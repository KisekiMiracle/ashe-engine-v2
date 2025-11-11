/** biome-ignore-all assist/source/organizeImports: <-> */
import { ArrowSvg } from "../ui/ArrowSvg";
import Button from "./Button";
import { Icon } from "@iconify-icon/react";
import { Popover } from "@base-ui-components/react/popover";
import { cn } from "@/lib/utils";
import styles from "../index.module.css";

export function DropdownButton() {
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
	</Popover.Root>;
}
