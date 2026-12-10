import { ClassifyWidget, BuildIS, BuildBS } from './Sorter.jsx';
import { EquationSim, DrCrSim, JournalSim } from './Simulators.jsx';
import { DiscountCalc, AdjustPractice, ScenarioExplorer, Judgements, VivaCards } from './Tools.jsx';
import { LedgerViewer, TBView, WorksheetView, StatementIS, StatementBS } from '../Accounting.jsx';

export const WIDGETS = {
  classify: ClassifyWidget,
  equationSim: EquationSim,
  drcrSim: DrCrSim,
  journalSim: JournalSim,
  buildIS: BuildIS,
  buildBS: BuildBS,
  discountCalc: DiscountCalc,
  adjustPractice: AdjustPractice,
  scenario: ScenarioExplorer,
  judgements: Judgements,
  vivaCards: VivaCards,
  ledgerViewer: LedgerViewer,
  tbView: TBView,
  worksheetView: WorksheetView,
  statementIS: StatementIS,
  statementBS: StatementBS,
};

export function Widget({ name, props }) {
  const C = WIDGETS[name];
  return C ? <C {...(props || {})} /> : null;
}
