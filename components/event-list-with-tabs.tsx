import { EventDisplayMode, Product } from "@models/models";
import { EventList } from "./event-list";
import EventListTabButtons from "@components/event-list-tab-buttons";

type EventListWithTabsProps = {
  products: Product[];
  showEventDisplayOptions?: boolean;
  eventDisplayMode?: EventDisplayMode;
  basePath: string;
};
export function EventListWithTabs({
  products,
  eventDisplayMode,
  basePath,
  showEventDisplayOptions,
}: EventListWithTabsProps) {
  return (
    <div>
      <EventListTabButtons basePath={basePath} />
      <EventList
        showEventDisplayOptions={showEventDisplayOptions}
        eventDisplayMode={eventDisplayMode}
        products={products}
      />
    </div>
  );
}
