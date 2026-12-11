import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import dbConnect from "@/lib/mongodb";
import Document from "@/models/document.model";
import { getSession } from "@/utils/getSession";
import { connection } from "next/server";
import Link from "next/link";
import DocumentsClient from "@/features/documents/components/DocumentsClient";
import { formatDate } from "@/utils/formatDate";
import { redirect } from "next/navigation";

export default async function DocumentsPage() {
  await connection();
  const session = await getSession();
  const user = session?.user?.id;

  if (!user) {
    redirect("/signin");
  }

  await dbConnect();
  const documents = await Document.find({ user })
    .sort({ updatedAt: -1 })
    .lean();

  const documentsData = documents.map((doc) => ({
    id: doc._id.toString(),
    title: doc.title,
    response: doc.response,
    operation: doc.operation,
    date: formatDate(doc.createdAt),
  }));
  return (
    <div className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]">
      <header className="mb-7 flex items-start justify-between gap-5">
        <div>
          <p className="mb-2 text-[13px] text-muted-foreground">
            Your writing space
          </p>
          <h1 className="mb-[7px] font-heading text-[30px] font-semibold leading-tight tracking-[-0.8px] text-foreground">
            My documents
          </h1>
          <p className="text-[15px] text-muted-foreground">
            Drafts and ideas you have saved along the way.
          </p>
        </div>
        <Link href="/write">
          <Button className="h-9 shrink-0 rounded-md border border-primary bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            <Plus size={14} />
            New document
          </Button>
        </Link>
      </header>
      <DocumentsClient documents={documentsData} />
    </div>
  );
}
