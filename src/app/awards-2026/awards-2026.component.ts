import { afterNextRender, ChangeDetectorRef, Component, ElementRef, inject, viewChild } from "@angular/core";
import { Clipboard } from "@angular/cdk/clipboard";
import { FormsModule } from "@angular/forms";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ActivatedRoute } from "@angular/router";
import { environment } from "../../environments/environment";
import { AWARDS_CLIPS_BY_ATHLETE, AwardsClip, awardsClipUrl } from "./awards-2026-clips";
import { awardsPortraitUrl } from "./awards-2026-portraits";
import { AWARDS_2026_CATEGORY_ARCS, AWARDS_2026_STATS } from "./awards-2026-stats";

interface AwardCategory {
  id: string;
  name: string;
  descriptor: string;
  pictogram: string | null;
  toolbarLabel?: string;
  nominees: string[];
}

interface HeroAthlete {
  name: string;
  sport: string;
}

interface AthleteCoverage {
  nominee: string;
  count: number;
  groups: { title: string; clips: AwardsClip[] }[];
}

@Component({
  selector: "app-awards-2026",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./awards-2026.component.html",
  styleUrls: ["./awards-2026.component.scss"],
})
export class Awards2026Component {
  private readonly voteApi = environment.production
    ? "https://iod-sports-awards-2026.iod-sports-u-8383.chatgpt.site/api/vote"
    : "/api/vote";
  readonly selectedChoices: Record<string, string> = {};
  readonly nomineeStats = AWARDS_2026_STATS;
  readonly mobileNomineeIndexes: Record<string, number> = {};
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly clipboard = inject(Clipboard);
  private readonly snackBar = inject(MatSnackBar);
  readonly awardsUrl = "https://iodsports.com/awards-2026";
  readonly reviewShows = [
    {
      title: "Season Review · Part 1",
      sports: "Badminton, Shooting, Archery and Weightlifting",
      startsAt: "2026-12-29T19:30:00+05:30",
      schedule: "29 Dec · 7:30 PM IST",
      url: "https://youtube.com/live/-x6xKkpO2Aw",
    },
    {
      title: "Season Review · Part 2",
      sports: "Athletics, Boxing, Wrestling and the wider year",
      startsAt: "2026-12-30T19:30:00+05:30",
      schedule: "30 Dec · 7:30 PM IST",
      url: "https://youtube.com/live/AhZ5hGSpyZo",
    },
  ] as const;
  showShareLink = false;
  private swipeStart?: Touch;
  private confirmationToken = "";
  readonly clipsByAthlete = AWARDS_CLIPS_BY_ATHLETE;
  readonly clipUrl = awardsClipUrl;
  readonly clipFormats = { short: "Short", video: "Video", replay: "Watch-along replay" };
  private readonly clipsDialog = viewChild.required<ElementRef<HTMLDialogElement>>("clipsDialog");
  private readonly clipsScroll = viewChild.required<ElementRef<HTMLElement>>("clipsScroll");
  private readonly changeDetector = inject(ChangeDetectorRef);
  activeCoverage: AthleteCoverage | null = null;
  readonly heroAthletes: HeroAthlete[] = [
    { name: "P. V. Sindhu", sport: "Badminton" },
    { name: "Aman Sehrawat", sport: "Wrestling" },
    { name: "Ankush Panghal", sport: "Boxing" },
    { name: "Esha Singh", sport: "Shooting" },
    { name: "Kumkum Mohod", sport: "Archery" },
    { name: "Mirabai Chanu", sport: "Weightlifting" },
    { name: "Gulveer Singh", sport: "Athletics" },
    { name: "Anahat Singh", sport: "Squash" },
  ];
  ballotEmail = "";
  submitting = false;
  ballotStage: "picking" | "pending" | "confirming" | "confirmed" = "picking";
  confirmationUnavailable = false;
  notice = "";
  noticeKind: "error" | "" = "";

  readonly categories: AwardCategory[] = [
    { id: "badminton", name: "IOD Best Badminton Athlete of the Year", descriptor: "The rally, the nerve, the moment.", pictogram: "badminton", nominees: ["Lakshya Sen", "P. V. Sindhu", "Ayush Shetty", "Treesa Jolly", "Gayatri Gopichand"] },
    { id: "wrestling", name: "IOD Best Wrestling Athlete of the Year", descriptor: "Strength, control and courage.", pictogram: "wrestling", nominees: ["Manisha Bhanwala", "Kajal Dhochak", "Neelam Sirohi", "Sujeet Kalkal", "Aman Sehrawat"] },
    { id: "boxing", name: "IOD Best Boxing Athlete of the Year", descriptor: "India’s sharpest fight stories.", pictogram: "boxing", nominees: ["Ankush Panghal", "Priya Ghanghas", "Preeti Pawar", "Arundhati Choudhary", "Lovlina Borgohain", "Parveen Hooda"] },
    { id: "shooting", name: "IOD Best Shooting Athlete of the Year", descriptor: "Composure when the target narrows.", pictogram: "shooting", nominees: ["Esha Singh", "Suruchi Phogat", "Neeru Dhanda", "Niraj Kumar", "Vivaan Kapoor", "Jaypal Malviya"] },
    { id: "archery", name: "IOD Best Archery Athlete of the Year", descriptor: "Precision under pressure.", pictogram: "archery", nominees: ["Dhiraj Bommadevara", "Kumkum Mohod", "Sahil Jadhav", "Chikitha Taniparthi", "Ankita Bhakat"] },
    { id: "weightlifting", name: "IOD Best Weightlifting Athlete of the Year", descriptor: "Power measured in one lift.", pictogram: "weightlifting", nominees: ["Mirabai Chanu", "Gyaneshwari Yadav", "Valluri Ajaya Babu", "Bedabrat Bharali", "Lovepreet Singh"] },
    { id: "track-road", name: "IOD Best Athletics — Track & Road Athlete of the Year", descriptor: "India in motion.", pictogram: "athletics", toolbarLabel: "Track", nominees: ["Gulveer Singh", "Vithya Ramraj", "Parul Chaudhary", "Vishal T. K.", "Sawan Barwal"] },
    { id: "field-combined", name: "IOD Best Athletics — Field & Combined Events Athlete of the Year", descriptor: "Distance, height and all-around ambition.", pictogram: "athletics", toolbarLabel: "Field", nominees: ["Tejaswin Shankar", "Sarvesh Kushare", "Murali Sreeshankar", "Ancy Sojan", "Yashvir Singh", "Pooja Singh"] },
    { id: "junior", name: "IOD Best Junior Athlete of the Year — U20", descriptor: "The next chapter starts now.", pictogram: null, toolbarLabel: "U20", nominees: ["Kumkum Mohod", "Kajal Dhochak", "Anahat Singh", "Pooja Singh", "Rishabh Das", "Basant Kumar Meghwal (high jump)"] },
    { id: "overall", name: "IOD Best Athlete of the Year", descriptor: "The season’s defining performance.", pictogram: null, toolbarLabel: "Overall", nominees: ["Dhiraj Bommadevara", "Kumkum Mohod", "Manisha Bhanwala", "Ankush Panghal", "Neeru Dhanda", "Esha Singh"] },
  ];

  readonly entryCount = this.categories.reduce((count, category) => count + category.nominees.length, 0);
  readonly athleteCount = new Set(this.categories.flatMap(({ nominees }) => nominees)).size;

  constructor() {
    const fragment = inject(ActivatedRoute).snapshot.fragment;
    if (fragment?.startsWith("confirm=")) {
      this.confirmationToken = fragment.slice("confirm=".length);
      this.ballotStage = "confirming";
      return;
    }

    afterNextRender(() => {
      const targetId = window.location.hash.slice(1);
      if (!this.categories.some(({ id }) => targetId === `category-${id}`)) return;

      // The route slides into place on entry, changing the target's scroll position.
      window.requestAnimationFrame(() => {
        const routeAnimations = this.host.getAnimations().map(({ finished }) => finished);
        void Promise.allSettled(routeAnimations).then(() => {
          if (this.host.isConnected) this.scrollToAwardElement(targetId);
        });
      });
    });
  }

  seasonArcFor(categoryId: string, nominee: string): string {
    return AWARDS_2026_CATEGORY_ARCS[categoryId]?.[nominee] ?? this.nomineeStats[nominee].seasonArc;
  }

  async shareBallot(): Promise<void> {
    this.showShareLink = false;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "IOD Sports Awards 2026",
          text: "Vote for the athletes who defined India’s Olympic sports season.",
          url: this.awardsUrl,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    if (this.clipboard.copy(this.awardsUrl)) {
      this.snackBar.open("Ballot link copied", "Close", { duration: 3000 });
    } else {
      this.showShareLink = true;
    }
  }

  get selectedCount(): number {
    return this.categories.filter((category) => Boolean(this.selectedChoices[category.id])).length;
  }

  select(categoryId: string, nominee: string): void {
    this.selectedChoices[categoryId] = nominee;
    this.notice = "";
    this.noticeKind = "";
  }

  clearChoice(categoryId: string): void {
    delete this.selectedChoices[categoryId];
    this.showNotice("", "");
  }

  activeNomineeIndex(categoryId: string): number {
    return this.mobileNomineeIndexes[categoryId] || 0;
  }

  cycleNominee(categoryId: string, direction: -1 | 1): void {
    const category = this.categories.find((item) => item.id === categoryId);
    if (!category) return;
    const current = this.activeNomineeIndex(categoryId);
    this.mobileNomineeIndexes[categoryId] = (current + direction + category.nominees.length) % category.nominees.length;
  }

  openClips(nominee: string): void {
    const clips = this.clipsByAthlete.get(nominee);
    if (!clips?.length) return;

    const groups = [
      { title: "Shorts", clips: clips.filter(clip => clip.kind === "short") },
      { title: "Full coverage", clips: clips.filter(clip => clip.kind !== "short") },
    ].filter(group => group.clips.length);
    this.activeCoverage = { nominee, count: clips.length, groups };
    // Render the athlete's name before the browser moves focus into the dialog.
    this.changeDetector.detectChanges();
    this.clipsDialog().nativeElement.showModal();
    this.clipsScroll().nativeElement.scrollTop = 0;
  }

  closeClips(event?: MouseEvent): void {
    const dialog = this.clipsDialog().nativeElement;
    if (!event || event.target === dialog) dialog.close();
  }

  startNomineeSwipe(event: TouchEvent): void {
    this.swipeStart = event.touches.length === 1 ? event.touches[0] : undefined;
  }

  endNomineeSwipe(event: TouchEvent, categoryId: string): void {
    const start = this.swipeStart;
    this.swipeStart = undefined;
    const end = event.changedTouches[0];
    if (!start || !end || start.identifier !== end.identifier) return;

    const horizontal = end.clientX - start.clientX;
    const vertical = end.clientY - start.clientY;
    if (Math.abs(horizontal) > 48 && Math.abs(horizontal) > Math.abs(vertical) * 1.4) {
      this.cycleNominee(categoryId, horizontal < 0 ? 1 : -1);
    }
  }

  shortCategoryName(name: string): string {
    return name.replace("IOD Best ", "").replace(" Athlete of the Year", "").replace(" — ", " · ");
  }

  portraitPosition(nominee: string): string {
    return nominee === "Aman Sehrawat" ? "center 50%" : "center 24%";
  }

  jumpToElement(event: Event, elementId: string): void {
    event.preventDefault();
    this.scrollToAwardElement(elementId);
  }

  continueToSubmit(event: Event): void {
    this.jumpToElement(event, "submit-ballot");
    document.getElementById("submit-heading")?.focus({ preventScroll: true });
  }

  private scrollToAwardElement(elementId: string): void {
    const target = document.getElementById(elementId);
    const scrollHost = target?.closest<HTMLElement>(".main-content");
    if (!target || !scrollHost) return;

    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const offset = target.getBoundingClientRect().top - scrollHost.getBoundingClientRect().top;
    scrollHost.scrollTo({ top: scrollHost.scrollTop + offset - margin, behavior: "instant" });
  }

  jumpToCategory(event: MouseEvent, categoryId: string): void {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const targetId = `category-${categoryId}`;
    this.jumpToElement(event, targetId);
    if (event.detail === 0) document.getElementById(targetId)?.focus({ preventScroll: true });
  }

  scrollCategoryCarousel(direction: "left" | "right"): void {
    document.getElementById("category-track")?.scrollBy({
      left: direction === "right" ? 420 : -420,
      behavior: "smooth",
    });
  }

  portraitFor(nominee: string): string {
    const portrait = this.nomineeStats[nominee]?.portrait;
    return portrait ? awardsPortraitUrl(portrait) : "assets/images/placeholder.svg";
  }

  handleImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = "assets/images/placeholder.svg";
  }

  async submitBallot(): Promise<void> {
    if (this.submitting || (this.ballotStage !== "picking" && this.ballotStage !== "pending")) return;
    if (!this.selectedCount) {
      this.showNotice("Choose at least one nominee before submitting.", "error");
      return;
    }
    const email = this.ballotEmail.trim();
    if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.showNotice("Enter a valid email address.", "error");
      return;
    }

    const resending = this.ballotStage === "pending";
    this.submitting = true;
    this.showNotice("", "");
    try {
      const response = await fetch(`${this.voteApi}/request`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, choices: this.selectedChoices }),
      });
      const data = await response.json().catch(() => null) as { status?: string; error?: string } | null;
      if (response.status !== 202 || data?.status !== "pending_confirmation") {
        this.showNotice(data?.error || "We couldn’t send a confirmation email. Please try again.", "error");
        return;
      }
      this.ballotEmail = email;
      this.ballotStage = "pending";
      this.showNotice(resending ? "A new confirmation link is on its way." : "", "");
      if (!resending) this.focusBallotStatus();
    } catch {
      this.showNotice("We couldn’t send a confirmation email. Please try again.", "error");
    } finally {
      this.submitting = false;
    }
  }

  async confirmVote(): Promise<void> {
    if (this.submitting || this.ballotStage !== "confirming" || this.confirmationUnavailable) return;
    this.submitting = true;
    this.showNotice("", "");
    try {
      const response = await fetch(`${this.voteApi}/confirm`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ token: this.confirmationToken }),
      });
      const data = await response.json().catch(() => null) as { status?: string; error?: string } | null;
      if (!response.ok || data?.status !== "confirmed") {
        this.confirmationUnavailable = [400, 409, 410].includes(response.status);
        this.showNotice(data?.error || "We couldn’t confirm your vote. Please try again.", "error");
        return;
      }

      this.clearConfirmationLink();
      this.ballotStage = "confirmed";
      this.focusBallotStatus();
    } catch {
      this.showNotice("We couldn’t confirm your vote. Please try again.", "error");
    } finally {
      this.submitting = false;
    }
  }

  returnToBallot(): void {
    if (this.ballotStage === "confirming") this.clearConfirmationLink();
    this.ballotStage = "picking";
    this.confirmationUnavailable = false;
    this.showNotice("", "");
    window.requestAnimationFrame(() => this.scrollToAwardElement("ballot"));
  }

  private clearConfirmationLink(): void {
    this.confirmationToken = "";
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
  }

  private focusBallotStatus(): void {
    window.requestAnimationFrame(() => {
      this.scrollToAwardElement("ballot-status");
      document.getElementById("ballot-status-heading")?.focus({ preventScroll: true });
    });
  }

  private showNotice(message: string, kind: "error" | ""): void {
    this.notice = message;
    this.noticeKind = kind;
  }
}
