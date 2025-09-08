import { NavLink } from "./NavLink";

export const NavLinks = ({ channel }: { channel: string }) => {
	const navLinks = [
		{ href: "/", label: "Home" },
		{ href: `/${channel}/products`, label: "Products" },
		{ href: `/${channel}/outlet`, label: "Outlet" },
		{ href: `/${channel}/contact`, label: "Contact" },
		{ href: `/${channel}/blog`, label: "Blog" },
	];

	return (
		<>
			{navLinks.map((link) => (
				<NavLink key={link.href} href={link.href}>
					{link.label}
				</NavLink>
			))}
		</>
	);
};
