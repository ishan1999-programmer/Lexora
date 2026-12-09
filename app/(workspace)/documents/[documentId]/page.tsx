import DocumentEditor from "@/features/documents/components/DocumentEditor";
import DocumentNotFound from "./not-found";
import dbConnect from "@/lib/mongodb";
import Document from "@/models/document.model";
import { connection } from "next/server";
import mongoose from "mongoose";
import type { DocumentPageProps } from "@/features/documents/types/document";

export default async function DocumentPage({ params }: DocumentPageProps) {
  await connection();
  const { documentId } = await params;
  if (!mongoose.Types.ObjectId.isValid(documentId)) {
    return <DocumentNotFound />;
  }
  await dbConnect();
  const document = await Document.findById(documentId).lean();
  if (!document) {
    return <DocumentNotFound />;
  }
  return (
    <div className="w-full px-5 pb-[72px] pt-[27px] sm:px-8 lg:px-[42px]">
      <DocumentEditor
        title={document.title}
        response={document.response}
        id={String(document._id)}
      />
    </div>
  );
}
