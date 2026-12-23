/**
 * Monografie: the page system for the Ferramenta family site, the engine
 * homepages and their documentation (ADR-0012). Import with
 * `ferramenta-family/monografie.css`, and on documentation pages also
 * `monografie-docs.css` and `monografie-ardo.css`. The entry also carries what
 * such a page needs from the rest of the package — the line-icon sprite, the
 * live registry facts and the comparison types — so a site imports from one
 * place.
 */
export type {
  ComparisonCell,
  ComparisonMark,
  ComparisonRow,
  ComparisonTableProps,
  Contender,
  MeasuredProps,
  MeasuredRow,
} from "./comparison-types.ts";
export {
  foundrySurface,
  foundryVars,
  ghostButton as monoGhostButton,
} from "./foundry-chrome.css.ts";
export { hasIdentity, IDENTITIES, type Identity } from "./identity.ts";
export { Mark, MarkDefs, type MarkProps } from "./Mark.tsx";
export {
  MonoCapabilityGrid,
  type MonoCapabilityGridProps,
  type MonoCapabilityItem,
} from "./MonoCapabilityGrid.tsx";
export {
  MonoBarChart,
  type MonoBarChartProps,
  type MonoBarRow,
  MonoSegmented,
  type MonoSegmentedOption,
  type MonoSegmentedProps,
  MonoTableView,
  type MonoTableViewProps,
} from "./MonoChart.tsx";
export {
  MonoFooter,
  type MonoFooterProps,
  MonoHeader,
  type MonoHeaderProps,
  MonoPage,
} from "./MonoChrome.tsx";
export { MonoCoverage, type MonoCoverageProps } from "./MonoCoverage.tsx";
export {
  MonoCode,
  MonoCodePair,
  type MonoCodeProps,
  MonoDiagram,
  MonoRenderedCode,
  type MonoRenderedCodeProps,
  MonoSyntax,
} from "./MonoDocsCode.tsx";
export {
  MonoArticle,
  type MonoArticleProps,
  type MonoBar,
  MonoBars,
  type MonoBarsProps,
  MonoChoices,
  MonoColumns,
  MonoExample,
  MonoFeatureGrid,
  MonoMeasured,
  MonoMedia,
  MonoSelect,
  MonoSteps,
  MonoTabs,
  MonoToggle,
} from "./MonoDocsParts.tsx";
export {
  MonoEcosystemFinale,
  type MonoEcosystemFinaleProps,
  MonoFinaleBand,
} from "./MonoEcosystemFinale.tsx";
export {
  MonoAside,
  type MonoAsideProps,
  MonoAsides,
  MonoFigures,
  type MonoFiguresProps,
  MonoInterlude,
  type MonoInterludeProps,
  MonoPhotoSheet,
  type MonoPhotoSheetProps,
  MonoQuestions,
  type MonoQuestionsProps,
} from "./MonoEditorial.tsx";
export {
  MonoApplications,
  MonoEngineCatalog,
  type MonoEngineCatalogProps,
  MonoWorkshop,
} from "./MonoFamily.tsx";
export { MonoFeatureMatrix, type MonoFeatureMatrixProps } from "./MonoFeatureMatrix.tsx";
export { type MonoFileEntry, MonoFileTree, type MonoFileTreeProps } from "./MonoFileTree.tsx";
export {
  type MonoBannerSource,
  type MonoHeroFigure,
  MonoMagazineHero,
  type MonoMagazineHeroProps,
} from "./MonoHero.tsx";
export {
  type MonoHeroCommand,
  MonoHeroInstall,
  type MonoHeroInstallProps,
} from "./MonoHeroInstall.tsx";
export {
  type MonoLayerItem,
  MonoLayerStack,
  type MonoLayerStackProps,
  type MonoLayerTone,
} from "./MonoLayerStack.tsx";
export {
  MonoActions,
  MonoChapter,
  type MonoChapterProps,
  MonoDisclosure,
  MonoExampleSwitch,
  type MonoExampleSwitchProps,
  MonoImageCompare,
  type MonoImageCompareProps,
  MonoMagazine,
  MonoPhotograph,
  type MonoPhotographProps,
  type MonoPhotoSource,
  MonoProductIcon,
  type MonoProductIconProps,
  MonoSpread,
  type MonoSpreadProps,
  MonoToolPicker,
  type MonoToolPickerProps,
} from "./MonoMagazine.tsx";
export { MonoModal, type MonoModalProps } from "./MonoModal.tsx";
export {
  MonoAction,
  type MonoActionProps,
  MonoClosing,
  type MonoClosingProps,
  MonoColophon,
  MonoEngraving,
  type MonoFact,
  MonoInfoIcon,
  MonoLeadIn,
  type MonoNoteProps,
  MonoOpening,
  type MonoOpeningProps,
  MonoPassage,
  type MonoPassageProps,
  MonoSection,
  type MonoSectionProps,
} from "./MonoParts.tsx";

export {
  MonoBenchmark,
  type MonoBenchmarkProps,
  MonoCompare,
  type MonoCompareProps,
  MonoDemo,
  type MonoDemoProps,
  MonoInstall,
  type MonoInstallProps,
  MonoProductPage,
  type MonoProductPageProps,
} from "./MonoProduct.tsx";
export { MonoRaceChart, type MonoRaceChartProps, type MonoRaceRow } from "./MonoRaceChart.tsx";
export {
  MonoBenchmarkTable,
  MonoComparisonTable,
  MonoGuideNavigation,
  MonoReadingLayout,
  type MonoReadingLayoutProps,
  MonoReadingTable,
  MonoSectionRail,
  type MonoSectionRailProps,
  MonoTable,
  type MonoTableProps,
  MonoTableViewport,
} from "./MonoReading.tsx";
export { MonoFamilyShowcase } from "./MonoShowcase.tsx";
export {
  type MonoSourceLine,
  MonoSourceLines,
  type MonoSourceLinesProps,
} from "./MonoSourceLines.tsx";
export {
  MonoCaption,
  MonoCard,
  type MonoCardProps,
  MonoCards,
  type MonoCardsProps,
  MonoCredit,
  MonoFacing,
  type MonoFacingProps,
  type MonoProof,
  MonoProofs,
  MonoSheet,
  type MonoSheetProps,
  type MonoTerm,
  MonoTerms,
  type MonoTermsProps,
  MonoVerdict,
  MonoWide,
} from "./MonoSpecimens.tsx";
export {
  MonoStagePair,
  type MonoStagePairProps,
  MonoSubBar,
  type MonoSubBarProps,
  type MonoSubOption,
  MonoWorkbench,
  type MonoWorkbenchProps,
  type MonoWorkbenchTab,
} from "./MonoWorkbench.tsx";
export { RegistryFacts, type RegistryFactsProps, useToolFacts } from "./RegistryFacts.tsx";
