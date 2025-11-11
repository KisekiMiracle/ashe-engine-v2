/** biome-ignore-all assist/source/organizeImports: <-> */
"use client";

import { ArrowSvg } from "./ArrowSvg";
import Button from "../button/Button";
import { Icon } from "@iconify-icon/react";
import { Popover } from "@base-ui-components/react/popover";
import { cn } from "@/lib/utils";
import styles from "../index.module.css";

export function Sidemenu() {
	return (
		<aside className="flex flex-col justify-between gap-4 shadow-md p-8 border border-neutral-100 rounded-r-2xl min-w-76 h-full">
			<div>
				<h1 className="px-4 font-bold text-xl">Scenes</h1>
				<hr />
			</div>
			<ul className="h-full">
				<li>
					<Button label="Main Area" variant="sidemenu" leadingIcon="mdi:home" />
					<Button
						label="Characters"
						variant="sidemenu"
						leadingIcon="material-symbols:person-text"
					/>
					<Button label="Inventory" variant="sidemenu" leadingIcon="mdi:home" />
				</li>
			</ul>
			<Popover.Root>
				<Popover.Trigger aria-label="Bold">
					<p
						className={cn(
							"flex items-center gap-2 bg-transparent hover:bg-neutral-100 focus-within:bg-neutral-50 active:bg-neutral-50 px-4 py-2 rounded-md w-full transition-all duration-200 hover:cursor-pointer",
						)}
					>
						<Icon icon="bitcoin-icons:gear-filled" width="24" height="24" />
						<span>System</span>
					</p>
				</Popover.Trigger>
				<Popover.Portal>
					<Popover.Positioner sideOffset={8} side="right">
						<Popover.Popup className={styles.Popup}>
							<Popover.Arrow className={styles.Arrow}>
								<ArrowSvg />
							</Popover.Arrow>
							<div className="flex flex-col gap-1 px-2 py-2 min-w-48">
								<Button
									label="Save Game"
									leadingIcon="material-symbols:save"
									variant="sidemenu"
								/>
								<Button
									label="Load Data"
									leadingIcon="material-symbols:upload-file-rounded"
									variant="sidemenu"
								/>
								<Button
									label="Game Settings"
									leadingIcon="icon-park-solid:setting-web"
									variant="sidemenu"
								/>
							</div>
						</Popover.Popup>
					</Popover.Positioner>
				</Popover.Portal>
			</Popover.Root>
		</aside>
	);
}
