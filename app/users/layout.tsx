import BottomBar from "@/components/includes/TaskBar";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      {/* Conteneur principal avec padding bottom pour ne pas être masqué par la BottomBar */}
      <main className="pb-32">
        {children}
      </main>

      {/* Barre de navigation fixe */}
      <BottomBar />
    </div>
  );
}