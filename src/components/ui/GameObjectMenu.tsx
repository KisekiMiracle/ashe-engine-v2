import { Dropdown } from "./Dropdown";

export function GameObjectMenu() {
	return (
		<aside className="shadow-md p-8 border border-neutral-100 rounded-l-2xl min-w-96 h-full">
			<div className="flex flex-col gap-8">
				<div>
					<h1 className="font-bold text-xl">Units</h1>
					<hr />
					<div className="flex flex-col gap-2 mt-4 h-fit">
						<Dropdown />
						<Dropdown />
						<Dropdown />
						<Dropdown />
						<Dropdown />
						<Dropdown />
					</div>
				</div>

				<div>
					<h1 className="font-bold text-xl">Inventory</h1>
					<hr />
					<div className="flex flex-col gap-2 mt-4 h-fit"></div>
				</div>
			</div>
		</aside>
	);
}
