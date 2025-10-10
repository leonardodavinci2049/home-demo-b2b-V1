import type { Metadata } from "next";
import CompanyHeader from "@/components/company/header";
import CompanyFooter from "@/components/company/footer";

export const metadata: Metadata = {
  title:
    "Empresa - " + (process.env.NEXT_PUBLIC_COMPANY_NAME || "Mundial Revenda"),
};

export default async function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Este é um Server Component por padrão
  return (
    <div>
      {/* Header - possível que precise de dados de sessão para controlar exibição de preços */}
      {/* Usamos componente client dentro do Server Component */}
      <CompanyHeader />

      <main className="min-h-[60vh] py-12">{children}</main>

      <CompanyFooter />
    </div>
  );
}
