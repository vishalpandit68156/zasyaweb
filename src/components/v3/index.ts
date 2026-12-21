/**
 * V3 component library.
 *
 * These replace the `v2-*` primitives route by route. Everything renders
 * inside a `.v3` subtree — see `src/app/v3.css` for why that scope matters
 * while both design systems are live.
 */
export { PulseDot, LogoLockup, StatusPill, TechTag, Button } from './Primitives';
export { GridBackdrop, HairlineGrid, HairlineCell, SectionHeader, PageHero, Section } from './Layout';
export { IndexRow, StatTile, StatPair, ProcessCard, GridCellLink, FlowChip, FlowStrip, MechanismMap, LogoStrip, ArtifactGallery, hasClearedLogos, hasArrivedArtifacts } from './Blocks';
export { default as InsightCard, toCardData } from './InsightCard';
export type { InsightCardData, InsightCardVariant } from './InsightCard';
export { default as InsightsGrid } from './InsightsGrid';
export { InsightsProvider, useInsightsFilter } from './InsightsBrowser';
export { default as InsightsSearchField } from './InsightsSearchField';
export { default as ArticleToc } from './ArticleToc';
export { default as ReadingProgress } from './ReadingProgress';
export { default as NewsletterSignup } from './NewsletterSignup';
export { DetailHero, ConsoleIndex } from './Blocks';
export { isWedgePath, WEDGE_PREFIX } from './ChromeGate';
export { default as SiteChrome } from './SiteChrome';
export { LandingArtwork } from './LandingArtwork';
export { ProofQuotes } from './ProofQuotes';
export { default as ClientQuoteCarousel } from './ClientQuoteCarousel';
export { default as PromoAside } from './PromoAside';
export { default as StageSwitcher } from './StageSwitcher';
export type { Stage } from './StageSwitcher';
export { LogoGroups } from './LogoGroups';
export type { LogoGroup, LogoMark } from './LogoGroups';
export { CampaignScroller } from './CampaignScroller';
export { OfferPair } from './OfferPair';
export type { OfferTier } from './OfferPair';
export { default as FooterCtaGate, pageOwnsCta } from './FooterCtaGate';
export { default as Breadcrumbs } from './Breadcrumbs';
export { MetricPair, Figure, HeroArt, SelfFillingGrid, Photograph, PhotoBand } from './Figures';
export { OutcomeCard } from './Cards';
export { CaseCard } from './CaseCard';
export { BlockIcon, SERVICE_ICON, serviceIcon } from './BlockIcons';
export type { BlockIconName } from './BlockIcons';
export type { Metric, FigureStep, FigureBranch } from './Figures';
export { SolutionArtwork } from './SolutionArtwork';
export type { SolutionArtworkVariant } from './SolutionArtwork';
export { ServiceArtwork } from './ServiceArtwork';
export type { ServiceArtworkVariant } from './ServiceArtwork';
export { IndustryArtwork, INDUSTRY_ARTWORK_VARIANT } from './IndustryArtwork';
export type { IndustryArtworkVariant } from './IndustryArtwork';
export { EcosystemArtwork } from './EcosystemArtwork';
export { CaseArtwork, CASE_ARTWORK_VARIANT } from './CaseArtwork';
export type { CaseArtworkVariant } from './CaseArtwork';
export { ProcessArtwork } from './ProcessArtwork';
export { FamilyArtwork } from './FamilyArtwork';
export { GrowthLoopArtwork } from './GrowthLoopArtwork';
export type { GrowthLoopVariant } from './GrowthLoopArtwork';
export { EmailWorkMarquee } from './EmailWorkMarquee';
export { ShortsSlider } from './ShortsSlider';
export { Walkthrough } from './Walkthrough';
export { RootCause } from './RootCause';
export { SendPathArtwork } from './SendPathArtwork';
