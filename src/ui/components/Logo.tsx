"use client";

import { usePathname } from "next/navigation";
import { LinkWithChannel } from "../atoms/LinkWithChannel";
import Image from "next/image";

export const Logo = () => {
	const pathname = usePathname();

	if (pathname === "/") {
		return (
			<Image
				src="/images/kisanbasketLogo.svg"
				alt="Kisan Basket Logo"
				fill
				className="object-contain"
				priority
			/>
		);
	}
	return (
		<LinkWithChannel aria-label="homepage" href="/">
			<Image
				src="/images/kisanbasketLogo.svg"
				alt="Kisan Basket Logo"
				fill
				className="object-contain"
				priority
			/>
		</LinkWithChannel>
	);
};
