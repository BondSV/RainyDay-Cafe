import { ActionConfig, ActionFlags, VisibleMetrics } from '../types/game';

function improved(valueBefore: number, valueAfter: number, lowerIsBetter = false) {
  return lowerIsBetter ? valueAfter < valueBefore : valueAfter > valueBefore;
}

export function generateTurnEventText(
  action: ActionConfig,
  before: VisibleMetrics,
  after: VisibleMetrics,
  flags: ActionFlags,
): string {
  switch (action.id) {
    case 'add-another-till':
      if (flags.tempStaffAdded || flags.rotaRedesigned || (flags.managerMovedEarlier && flags.headBaristaMovedEarlier)) {
        return 'A second till is now running at the counter. Orders were taken faster, but drinks and food started stacking up behind the counter and the front area felt tighter.';
      }
      return 'A second till is now in place at the counter. During the morning rush, it sat mostly unused and the area felt more cramped.';
    case 'hire-temp-staff':
      if (flags.extraTillInstalled) {
        return 'An extra pair of hands joined the morning shift and both tills could be used. Orders entered the system faster, but the preparation area fell behind and the counter stayed congested.';
      }
      return 'A temporary team member joined the morning peak. The counter felt busier, but people still needed direction and the shift looked more expensive.';
    case 'extend-weekday-hours':
      return 'The café now stays open later on weekdays. The day looked longer, but the morning rush still felt much the same and the rota looked stretched.';
    case 'run-discount-promotion':
      return 'The promotion drew more people back to the café. The queue thickened quickly and the front counter became harder to move around.';
    case 'expand-menu-options':
      return 'More items are now being offered at the counter. Staff paused more often to check options and orders took longer to assemble.';
    case 'add-self-service-pastries':
      return 'Pastries are now displayed beside the till for quick grabbing. The area around the counter felt busier and restocking needed more attention.';
    case 'move-manager-earlier':
      if (flags.rotaRedesigned) {
        return 'The manager is now on site earlier and the morning shift looked more directed. Staff stepped into place sooner and the queue moved with less stop-start hesitation.';
      }
      return 'The manager is now present earlier in the morning. The counter looked more orderly, although the shift still carried some strain later in the day.';
    case 'move-head-barista-earlier':
      if (flags.prepAheadEnabled || flags.menuSimplified || flags.rotaRedesigned) {
        return 'The head barista now starts alongside Assistant Barista #1 at 7 AM. During the morning peak, drinks came out noticeably faster and the queue moved more steadily.';
      }
      return 'The head barista is now in place from opening time. Coffee service picked up earlier and the morning queue stopped building quite so sharply.';
    case 'shorten-late-hours':
      return 'Weekday closing time has been pulled back. The late shift looked lighter and the overall schedule felt less stretched by the end of the day.';
    case 'add-coffee-machine':
      if (flags.workZonesCreated || flags.peakTaskSpecialisation) {
        return 'A second coffee machine is now operating in a clearer prep setup. Drinks came out faster and the backlog behind the counter eased.';
      }
      return 'A second coffee machine has been installed in the shared prep area. Drink output improved, but the space behind the counter still felt tight.';
    case 'simplify-menu':
      return 'The menu now focuses on a smaller core range. Orders were easier to take and prepare, and fewer pauses were needed to check ingredients or options.';
    case 'prep-before-peak':
      return 'Popular ingredients are now prepped before the morning rush. Staff spent less time assembling basic orders from scratch once the queue formed.';
    case 'create-work-zones':
      return 'The shared counter space has been divided into clearer work zones. Staff crossed over each other less often and the area felt easier to work in.';
    case 'task-specialisation':
      return 'Peak-hour roles are now assigned more clearly. During busy periods, staff stayed on their stations longer and service looked more consistent.';
    case 'introduce-sops':
      return 'Simple task instructions are now posted behind the counter. Orders were handled in a more repeatable way, with fewer pauses over what to do next.';
    case 'mark-queue-path':
      if (flags.pickupSeparated) {
        return 'A marked queue line now guides customers into a clearer path and the pickup point is out of the way. The front counter felt easier to navigate during the rush.';
      }
      return 'A clear queue path is now marked on the floor. Customers lined up more cleanly and the counter felt a little less crowded.';
    case 'separate-pickup-point':
      if (flags.queuePathMarked) {
        return 'The pickup point has been moved away from the ordering queue. People collecting drinks no longer cut across the line and the front area moved more smoothly.';
      }
      return 'The pickup point has been moved away from the ordering spot. Customers collecting orders blocked the queue less often.';
    case 'stock-sheet-routine':
      return 'A simple stock sheet and reorder routine are now in use. Ingredients were checked more reliably and fewer missing items caught staff by surprise.';
    case 'redesign-rota':
      if (flags.headBaristaMovedEarlier || flags.managerMovedEarlier || flags.lateHoursShortened) {
        return 'The rota has been rebuilt around hourly demand patterns. The morning peak looked better covered and the quieter parts of the day felt less overstaffed.';
      }
      return 'Staffing hours are now aligned more closely to the till data. The busiest period looked better covered and idle time later in the day eased slightly.';
    case 'peak-task-board':
      return 'A simple task board now sits behind the counter for the morning peak. Staff checked it quickly and slipped into roles with less verbal back-and-forth.';
    default:
      if (improved(before.waitingTime, after.waitingTime, true)) {
        return 'The queue moved a little more steadily after the change. The counter area looked easier to manage during the rush.';
      }
      return 'The change altered how the café felt during the rush. Some pressure shifted, but the morning service still looked uneven.';
  }
}
