
import Image from "next/image";
import { CheckoutLink } from "./CheckoutLink";
import { DeleteLineButton } from "./DeleteLineButton";
import * as Checkout from "@/lib/checkout";
import { formatMoney } from "@/lib/utils";
import { LinkWithChannel } from "@/ui/atoms/LinkWithChannel";
import { QuantityAdjuster } from "@/checkout/components/CartItems";
export const metadata = {
	title: "Shopping Cart",
};
export default async function Page(props: { params: Promise<{ channel: string }> }) {
	const params = await props.params;
	const checkoutId = await Checkout.getIdFromCookies(params.channel);
	const checkout = await Checkout.find(checkoutId);

	if (!checkout || checkout.lines.length < 1) {
		return (
			<section
				className="mx-auto max-w-7xl p-8"
				style={{
					backgroundImage: `linear-gradient(to bottom right, #FFF8DC, white, #FFF8DC)`,
				}}
			>
				<h1 className="mt-8 text-3xl font-bold text-neutral-900">Your Shopping Cart is empty</h1>
				<p className="my-12 text-sm text-neutral-500">
					Looks like you haven't added any items to the cart yet.
				</p>
				<LinkWithChannel
					href="/products"
					className="inline-block max-w-full rounded border border-transparent bg-neutral-900 px-6 py-3 text-center font-medium text-neutral-50 hover:bg-neutral-800 aria-disabled:cursor-not-allowed aria-disabled:bg-neutral-500 sm:px-16"
				>
					Explore products
				</LinkWithChannel>
			</section>
		);
	}
	// const onQuantityChange = async (value: number) => {
	// 	console.log("onQuantityChange", value);
	// }
	return (
		<>
			<section
				className="relative min-h-[200px] overflow-hidden lg:min-h-[600px]"
				style={{
					backgroundImage: `linear-gradient(to bottom right, #FFF8DC, white, #FFF8DC)`,
				}}
			>
				<div className="flex flex-col gap-8 p-3 md:p-5 lg:flex-row max-w-7xl lg:mx-auto">
					<ul
						data-testid="CartProductList"
						role="list"
						className="mb-4 w-full divide-y divide-[#aeb1b2] md:px-4 lg:mb-28 lg:w-2/3"
					>
						<div className="lg:col-span-2 space-y-4">
							{checkout.lines.map((item) => (
								<div
									key={item.id}
									className="bg-white/50 rounded-lg p-4 sm:p-6 border border-border"
								>
									<div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-4 sm:space-y-0">
										{/* Product Image */}
										{item.variant?.product?.thumbnail?.url && (
											<Image
												src={item.variant.product.thumbnail.url}
												alt={item.variant.product.thumbnail.alt ?? ""}
												width={96}
												height={96}
												className="w-20 h-20 object-cover rounded-lg"
											/>
										)}

										{/* Product Info + Actions */}
										<div className="flex-1 space-y-2">
											<div>
												<h3 className="font-semibold text-foreground">
													{item.variant?.product?.name}
												</h3>
												<p className="text-sm text-muted-foreground">
													{item.variant?.product?.category?.name}
												</p>
											</div>

											{/* Quantity Controls + Price + Delete */}
											<div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
												{/* Quantity Controls */}
												<QuantityAdjuster initialQuantity={item.quantity} />
												{/* Price */}
												<div className="text-right min-w-[90px]">
													<p className="font-semibold text-foreground">
														{formatMoney(
															(item.totalPrice?.gross?.amount || 0) * item.quantity,
															item.totalPrice?.gross?.currency
														)}
													</p>
													<p className="text-sm text-muted-foreground">
														{formatMoney(
															item.totalPrice?.gross?.amount || 0,
															item.totalPrice?.gross?.currency
														)} each
													</p>
												</div>

												{/* Delete Button */}
												<div>
													<DeleteLineButton checkoutId={checkoutId} lineId={item.id} />
												</div>
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					</ul>
					{/* Rest of your component remains the same */}
					<div className="lg:col-span-1">
						<div className="bg-white/50 rounded-lg p-6 border border-border sticky top-4">
							<h2 className="text-xl font-semibold mb-4">Order Summary</h2>
							<div className="space-y-3 mb-6">
								<div className="flex justify-between">
									<span className="text-muted-foreground">Items ({checkout?.lines?.length})</span>
									<span className="font-medium">
										{formatMoney(checkout.totalPrice.gross.amount, checkout.totalPrice.gross.currency)}
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-muted-foreground">Delivery</span>
									<span className="font-medium text-primary">Free</span>
								</div>
								<hr className="border-border" />
								<div className="flex justify-between text-lg font-semibold">
									<span>Total</span>
									<span>
										{formatMoney(checkout.totalPrice.gross.amount, checkout.totalPrice.gross.currency)}
									</span>
								</div>
							</div>
							<CheckoutLink
								checkoutId={checkoutId}
								disabled={!checkout.lines.length}
								className="w-full rounded-md bg-[#8BC34A]"
							/>
							<div className="text-center mt-4">
								<LinkWithChannel
									href="/"
									className="text-primary hover:underline text-sm"
								>
									Continue Shopping
								</LinkWithChannel>
							</div>
							<div className="mt-6 pt-6 border-t border-border justify-center flex">
								<div className="text-sm text-muted-foreground space-y-2">
									<div className="flex items-center space-x-2">
										<div className="w-2 h-2 bg-[#8BC34A] rounded-full"></div>
										<span>100% Quality Guarantee</span>
									</div>
									<div className="flex items-center space-x-2">
										<div className="w-2 h-2 bg-[#8BC34A] rounded-full"></div>
										<span>Easy Returns & Refunds</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}