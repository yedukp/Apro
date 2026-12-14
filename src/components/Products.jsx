import ProductCard from "./ProductCard";
import { CheckingVisual, CreditVisual, TreasuryVisual } from "./Visuals";

export default function Products() {
  return (
    <section className="products">
      <ProductCard
        tag="Send money"
        title="Business Checking Accounts"
        description="Manage your operating cash without annoying ACH fees and enjoy 24/7 customer support."
        tone="blue"
      >
        <CheckingVisual />
      </ProductCard>

      <div className="products-right">
        <ProductCard
          tag="Control Spend"
          title="Business Credit Cards"
          description="Stop non-compliant spend in real time and automate your expense accounting."
          tone="beige"
        >
          <CreditVisual />
        </ProductCard>

        <ProductCard
          tag="Earn yield"
          title="AproTreasury"
          description="Earn up to 5.30%* yield on your cash with Apro Treasury."
          tone="green"
        >
          <TreasuryVisual />
        </ProductCard>
      </div>
    </section>
  );
}