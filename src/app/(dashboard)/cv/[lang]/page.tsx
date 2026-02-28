import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { CvEditor } from "@/components/cv/CvEditor";
import { emptyCv, type JsonResume } from "@/schemas/cv";

export default async function CvEditPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const { lang } = await params;

  const cv = await prisma.cvData.findUnique({
    where: {
      userId_lang: {
        userId: session.user.id,
        lang,
      },
    },
  });

  // Falls kein CV fuer diese Sprache existiert, leer starten
  const initialData = cv ? (cv.data as unknown as JsonResume) : emptyCv;

  return <CvEditor lang={lang} initialData={initialData} />;
}
