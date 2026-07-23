import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useCart, lineTotal } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Amma's Kitchen" },
      { name: "description", content: "Review your order, add delivery details and pay." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

type Step = "cart" | "address" | "payment" | "done";

function CartPage() {
  const { items, subtotal, updateQty, remove, clear } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [address, setAddress] = useState({ name: "", phone: "", address: "", landmark: "", pin: "" });
  const [pay, setPay] = useState("upi");
  const [orderId] = useState(() => "AK" + Math.floor(100000 + Math.random() * 900000));

  const delivery = subtotal > 0 ? 25 : 0;
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + gst;

  if (items.length === 0 && step !== "done") {
    return (
      <div className="container-page py-24 text-center">
        <ShoppingBag className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="mt-4 font-display text-3xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">Browse today's freshly cooked curries.</p>
        <Link to="/menu"><Button className="mt-6">See today's menu</Button></Link>
      </div>
    );
  }

  if (step === "done") {
    return (
      <div className="container-page py-16">
        <div className="mx-auto max-w-lg rounded-3xl border border-border bg-card p-8 text-center shadow-warm">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-leaf/10 text-leaf text-2xl">✓</div>
          <h1 className="mt-4 font-display text-3xl font-semibold">Order confirmed!</h1>
          <p className="mt-2 text-muted-foreground">Your Amma is preparing your lunch. You'll get updates on your phone.</p>
          <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-background text-sm">
            <div className="flex justify-between px-4 py-3"><span className="text-muted-foreground">Order ID</span><span className="font-semibold">{orderId}</span></div>
            <div className="flex justify-between px-4 py-3"><span className="text-muted-foreground">Estimated delivery</span><span>Today · 1:00 – 1:45 pm</span></div>
            <div className="flex justify-between px-4 py-3"><span className="text-muted-foreground">Status</span><span className="text-leaf">🍳 Being cooked</span></div>
            <div className="flex justify-between px-4 py-3"><span className="text-muted-foreground">Amount paid</span><span className="font-semibold">₹{total}</span></div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Please come to the pickup point at your delivery window.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/menu"><Button variant="outline">Order more</Button></Link>
            <Link to="/"><Button>Back home</Button></Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-12">
      <h1 className="font-display text-3xl font-semibold md:text-4xl">
        {step === "cart" && "Your Cart"}
        {step === "address" && "Delivery Details"}
        {step === "payment" && "Payment"}
      </h1>
      <div className="mt-2 text-sm text-muted-foreground">
        <Steps step={step} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          {step === "cart" && (
            <div className="space-y-3">
              {items.map((it) => (
                <div key={it.dish.id + it.size} className="flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft">
                  <img src={it.dish.image} alt={it.dish.name} className="h-24 w-24 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold">{it.dish.name}</div>
                        <div className="text-xs text-muted-foreground">{it.size} · {it.addOns.length ? `+${it.addOns.length} add-ons` : "No add-ons"}</div>
                      </div>
                      <div className="font-semibold text-primary">₹{lineTotal(it)}</div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-border">
                        <button className="grid h-8 w-8 place-items-center" onClick={() => updateQty(it.dish.id, it.qty - 1)}>−</button>
                        <span className="w-6 text-center text-sm">{it.qty}</span>
                        <button className="grid h-8 w-8 place-items-center" onClick={() => updateQty(it.dish.id, it.qty + 1)}>+</button>
                      </div>
                      <button className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive" onClick={() => remove(it.dish.id)}>
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button className="text-xs text-muted-foreground hover:text-destructive" onClick={clear}>Clear cart</button>
            </div>
          )}

          {step === "address" && (
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
              <Field label="Full name"><Input value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} /></Field>
              <Field label="Mobile number"><Input value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} inputMode="tel" /></Field>
              <Field label="Delivery address"><Textarea rows={3} value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })} /></Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Landmark"><Input value={address.landmark} onChange={(e) => setAddress({ ...address, landmark: e.target.value })} /></Field>
                <Field label="PIN code"><Input value={address.pin} onChange={(e) => setAddress({ ...address, pin: e.target.value })} inputMode="numeric" /></Field>
              </div>
            </div>
          )}

          {step === "payment" && (
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <RadioGroup value={pay} onValueChange={setPay} className="space-y-3">
                {[
                  { v: "upi", l: "UPI (GPay, PhonePe, Paytm)" },
                  { v: "card", l: "Credit / Debit card" },
                  { v: "netbanking", l: "Net Banking" },
                  { v: "cod", l: "Cash on Delivery" },
                ].map((o) => (
                  <label key={o.v} className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 text-sm">
                    <RadioGroupItem value={o.v} /> {o.l}
                  </label>
                ))}
              </RadioGroup>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h3 className="font-display text-lg font-semibold">Bill summary</h3>
          <dl className="mt-4 space-y-2 text-sm">
            <Row label="Subtotal" value={`₹${subtotal}`} />
            <Row label="Delivery" value={`₹${delivery}`} />
            <Row label="GST (5%)" value={`₹${gst}`} />
            <div className="my-2 border-t border-border" />
            <Row label="Total" value={`₹${total}`} bold />
          </dl>
          <Button
            className="mt-5 w-full"
            onClick={() => {
              if (step === "cart") setStep("address");
              else if (step === "address") {
                if (!address.name || !address.phone || !address.address || !address.pin) {
                  toast.error("Please fill all delivery details");
                  return;
                }
                setStep("payment");
              } else if (step === "payment") {
                setStep("done");
                clear();
                toast.success("Order placed successfully");
              }
            }}
          >
            {step === "cart" && "Add Address"}
            {step === "address" && "Continue to Payment"}
            {step === "payment" && `Pay ₹${total}`}
          </Button>
          {step !== "cart" && (
            <button className="mt-3 w-full text-xs text-muted-foreground hover:text-foreground" onClick={() => setStep(step === "payment" ? "address" : "cart")}>
              ← Back
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}

function Steps({ step }: { step: Step }) {
  const items = ["Cart", "Address", "Payment", "Done"];
  const idx = { cart: 0, address: 1, payment: 2, done: 3 }[step];
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      {items.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          <span className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-semibold ${i <= idx ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{i + 1}</span>
          <span className={i <= idx ? "text-foreground" : "text-muted-foreground"}>{l}</span>
          {i < items.length - 1 && <span className="text-muted-foreground">›</span>}
        </span>
      ))}
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex items-center justify-between ${bold ? "text-base font-semibold text-foreground" : "text-muted-foreground"}`}>
      <span>{label}</span><span>{value}</span>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
