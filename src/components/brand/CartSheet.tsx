import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function CartSheet() {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalCount,
    subtotal,
    shipping,
    totalAmount,
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState<"cart" | "address" | "success">("cart");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep("success");
    clearCart();
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => { if (!open) { closeCart(); setCheckoutStep("cart"); } }}>
      <SheetContent side="right" className="flex flex-col w-full sm:max-w-md p-0 bg-background border-l border-border">
        {/* Sheet Header */}
        <SheetHeader className="p-5 border-b border-border bg-card">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-display text-lg font-bold flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-primary" />
              <span>புத்தகக் கூடை (Shopping Cart)</span>
            </SheetTitle>
            <span className="text-xs font-bold bg-primary/10 text-primary px-2.5 py-1 rounded-full">
              {totalCount} {totalCount === 1 ? "Book" : "Books"}
            </span>
          </div>
          {shipping === 0 && subtotal > 0 && (
            <div className="mt-2 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/40 p-1.5 rounded">
              <Truck className="h-3.5 w-3.5" /> இலவச கூரியர் டெலிவரி தகுதி பெற்றது! (Free Delivery Applied)
            </div>
          )}
        </SheetHeader>

        {/* Sheet Content Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {checkoutStep === "cart" && (
            <>
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground mb-4">
                    <ShoppingBag className="h-8 w-8 stroke-1" />
                  </div>
                  <h3 className="font-display text-base font-bold">உங்கள் கார்ட் காலியாக உள்ளது</h3>
                  <p className="mt-1 font-tamil text-xs text-muted-foreground max-w-xs">
                    ஆனந்த் சீனிவாசன் அவர்களின் நிதி நூல்களைப் பார்வையிட புத்தக அங்காடிக்குச் செல்லுங்கள்.
                  </p>
                  <Link
                    to="/books"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    புத்தகங்களைப் பார்வையிட &rarr;
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 border border-border bg-card p-3 rounded-sm transition-all hover:border-foreground/20"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        onError={(e) => {
                          e.currentTarget.src = "/site-assets/bab42595798c9695.png";
                        }}
                        className="h-20 w-16 object-contain bg-muted p-1 shrink-0 border border-border"
                      />
                      <div className="min-w-0 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-tamil text-xs font-bold text-foreground line-clamp-2 leading-tight">
                              {item.title}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              className="text-muted-foreground hover:text-rose-600 transition-colors p-1"
                              aria-label="Remove"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-[10px] text-muted-foreground mt-0.5">{item.author}</p>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center border border-border bg-background rounded">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.title}`}
                              className="px-2.5 py-1 text-xs hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold font-mono tabular-nums">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label={`Increase quantity of ${item.title}`}
                              className="px-2.5 py-1 text-xs hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <div className="text-right tabular-nums">
                            <span className="font-display text-sm font-bold text-foreground">
                              ₹{item.price * item.quantity}
                            </span>
                            {item.quantity > 1 && (
                              <span className="block text-[10px] text-muted-foreground font-mono">
                                (₹{item.price} each)
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {checkoutStep === "address" && (
            <form onSubmit={handleCheckoutSubmit} id="checkout-form" className="space-y-3 font-tamil">
              <div className="border border-primary/20 bg-primary/5 p-3 rounded text-xs mb-3">
                <span className="font-bold text-foreground block">டெலிவரி முகவரி (Shipping Address)</span>
                <span className="text-muted-foreground text-[11px]">
                  அனைத்து இந்தியப் பகுதிகளுக்கும் விரைவு கூரியர் மூலம் டெலிவரி செய்யப்படும்.
                </span>
              </div>

              <div>
                <label className="text-[11px] font-bold text-foreground block mb-1">முழுப் பெயர் (Full Name) *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="உதாரணம்: K. ரமேஷ்"
                  className="w-full border border-input bg-background p-2 text-xs outline-none focus:border-primary rounded"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-foreground block mb-1">தொலைபேசி எண் (Mobile Number) *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="10-இலக்க மொபைல் எண்"
                  className="w-full border border-input bg-background p-2 text-xs outline-none focus:border-primary rounded"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-foreground block mb-1">முகவரி (Street Address) *</label>
                <textarea
                  rows={2}
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="வீட்டு எண், தெரு பெயர், பகுதி"
                  className="w-full border border-input bg-background p-2 text-xs outline-none focus:border-primary rounded"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-bold text-foreground block mb-1">ஊர் / நகரம் (City) *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="சென்னை / கோவை"
                    className="w-full border border-input bg-background p-2 text-xs outline-none focus:border-primary rounded"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-foreground block mb-1">அஞ்சல் குறியீடு (Pincode) *</label>
                  <input
                    type="text"
                    required
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="600001"
                    className="w-full border border-input bg-background p-2 text-xs outline-none focus:border-primary rounded font-mono"
                  />
                </div>
              </div>
            </form>
          )}

          {checkoutStep === "success" && (
            <div className="py-12 text-center">
              <div className="h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 mx-auto flex items-center justify-center mb-4">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h3 className="font-display text-xl font-bold">ஆர்டர் பதிவு செய்யப்பட்டது!</h3>
              <p className="mt-2 font-tamil text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
                உங்கள் புத்தக ஆர்டர் வெற்றிகரமாக பதிவு செய்யப்பட்டுள்ளது. டெஸ்பாட்ச் மற்றும் டிராக்கிங் விவரங்கள்
                உங்கள் மொபைல் எண்ணிற்கு SMS அனுப்பப்படும்.
              </p>
              <div className="mt-6 border border-border bg-card p-4 text-xs font-mono text-muted-foreground text-left max-w-xs mx-auto">
                <p>Order ID: #MP-{Math.floor(100000 + Math.random() * 900000)}</p>
                <p>Payment: Cash on Delivery / Verified</p>
                <p>Est. Delivery: 3-5 Working Days</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCheckoutStep("cart");
                  closeCart();
                }}
                className="mt-6 bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground hover:bg-primary/90"
              >
                தொடர்ந்து வாசிக்க (Continue)
              </button>
            </div>
          )}
        </div>

        {/* Sheet Footer - Bill Summary & Checkout Button */}
        {items.length > 0 && checkoutStep !== "success" && (
          <div className="p-5 border-t border-border bg-card space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>கூட்டுத் தொகை (Subtotal)</span>
                <span className="font-mono font-medium text-foreground">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>கூரியர் கட்டணம் (Shipping)</span>
                <span className="font-mono font-medium text-foreground">
                  {shipping === 0 ? (
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">இலவசம் (FREE)</span>
                  ) : (
                    `₹${shipping}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-foreground border-t border-border pt-2">
                <span>மொத்தத் தொகை (Total)</span>
                <span className="font-display font-extrabold text-primary text-base">₹{totalAmount}</span>
              </div>
            </div>

            {checkoutStep === "cart" ? (
              <button
                type="button"
                onClick={() => setCheckoutStep("address")}
                className="w-full flex items-center justify-center gap-2 bg-primary py-3 text-sm font-bold text-primary-foreground shadow hover:bg-primary/90 transition-all font-tamil"
              >
                <span>ஆர்டர் செய்ய தொடரவும் (Proceed to Checkout)</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutStep("cart")}
                  className="px-3 py-2.5 border border-border text-xs font-semibold hover:bg-muted"
                >
                  பின்செல்
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition-all font-tamil"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>ஆர்டரை உறுதி செய்க (Confirm Order ₹{totalAmount})</span>
                </button>
              </div>
            )}

            <p className="text-center text-[10px] text-muted-foreground">
              100% பாதுகாப்பான அசல் வெளியீட்டாளர் டெலிவரி · PayU / Razorpay Verified
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

