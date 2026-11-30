import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Lumon Construtora | Saphira Residence, Lages",
 description: "Saphira Residence, da Lumon Construtora e Incorporadora: studios e apartamentos de 1 e 2 dormitórios, de 30 a 70 m², no bairro Universitário, em Lages/SC. A partir de R$ 334 mil com vaga de garagem e financiamento facilitado. Obras em andamento.",
 openGraph: {title:"Saphira Residence | Lumon Construtora",description:"Seu primeiro imóvel no bairro Universitário, em Lages. A partir de R$ 334 mil com vaga de garagem. Obras em andamento.",images:["/images/saphira-fachada.jpg"],locale:"pt_BR",type:"website"},
 icons: {icon:"/favicon.svg",shortcut:"/favicon.svg"},
};
export default function RootLayout({children}: Readonly<{children:React.ReactNode}>) {return <html lang="pt-BR"><body>{children}</body></html>}
