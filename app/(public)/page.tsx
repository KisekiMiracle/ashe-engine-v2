/** biome-ignore-all assist/source/organizeImports: <-> */
"use client";

import { Playarea } from "@/src/components";
import { itemTemplate } from "@/src/data/Items";
import { useEffect } from "react";

export default function Home() {
	useEffect(() => {
		itemTemplate();
	}, []);

	return <Playarea />;
}
