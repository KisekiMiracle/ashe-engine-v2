/** biome-ignore-all assist/source/organizeImports: <-> */
import { ChevronIcon } from "./ChevronSvg";
import { Collapsible } from "@base-ui-components/react/collapsible";

export function Dropdown() {
	return (
		<Collapsible.Root className="flex flex-col justify-center w-full text-gray-900">
			<Collapsible.Trigger className="group flex items-center gap-2 bg-gray-100 hover:bg-gray-200 active:bg-gray-200 px-2 py-1 rounded-sm focus-visible:outline-2 focus-visible:outline-blue-800 font-medium text-sm">
				<ChevronIcon className="size-3 group-data-panel-open:rotate-90 transition-all ease-out" />
				Recovery keys
			</Collapsible.Trigger>
			<Collapsible.Panel className="flex flex-col justify-end h-(--collapsible-panel-height) data-ending-style:h-0 data-starting-style:h-0 overflow-hidden text-sm transition-all ease-out">
				<div className="flex flex-col gap-2 bg-gray-100 mt-1 py-2 pl-7 rounded-sm cursor-text">
					<div>alien-bean-pasta</div>
					<div>wild-irish-burrito</div>
					<div>horse-battery-staple</div>
				</div>
			</Collapsible.Panel>
		</Collapsible.Root>
	);
}
