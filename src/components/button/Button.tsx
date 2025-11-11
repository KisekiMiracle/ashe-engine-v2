/** biome-ignore-all assist/source/organizeImports: <-> */
import type { ComponentPropsWithoutRef, Ref } from "react";

import { Icon } from "@iconify-icon/react";
import { cn } from "@/lib/utils";

interface Props extends ComponentPropsWithoutRef<"button"> {
	label: string;
	leadingIcon?: string;
	trailingIcon?: string;
	variant?: string;
	href?: string;
	ref?: Ref<HTMLButtonElement> | undefined;
}

export default function Button({
	label,
	leadingIcon,
	trailingIcon,
	variant,
	href,
	ref,
	...props
}: Props) {
	return (
		<button
			type="button"
			className={cn(
				"flex items-center gap-2 bg-transparent transition-all duration-200 hover:cursor-pointer",
				{
					" hover:bg-neutral-100 rounded-sm px-4 py-2 w-full":
						variant === "sidemenu",
				},
			)}
			ref={ref}
			{...props}
		>
			{leadingIcon && <Icon icon={leadingIcon} width="24" height="24" />}
			{!href ? (
				<span className="mt-0.5">{label}</span>
			) : (
				<a href={href} className="mt-0.5">
					{label}
				</a>
			)}
			{trailingIcon && <Icon icon={trailingIcon} width="24" height="24" />}
		</button>
	);
}
