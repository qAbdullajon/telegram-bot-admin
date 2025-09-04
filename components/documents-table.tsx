"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { MoreHorizontal, Search, Download, Trash2, Plus } from "lucide-react"
import { UploadDocumentModal } from "./upload-document-modal"

interface Document {
  id: string
  fileName: string
  uploadDate: string
  fileSize: number
  fileType: string
  uploadedBy: string
}

// Mock data
const mockDocuments: Document[] = [
  {
    id: "1",
    fileName: "user-manual.pdf",
    uploadDate: "2024-01-15T10:30:00Z",
    fileSize: 2048576, // 2MB
    fileType: "application/pdf",
    uploadedBy: "admin",
  },
  {
    id: "2",
    fileName: "api-documentation.docx",
    uploadDate: "2024-01-20T14:15:00Z",
    fileSize: 1536000, // 1.5MB
    fileType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    uploadedBy: "admin",
  },
  {
    id: "3",
    fileName: "feature-specifications.txt",
    uploadDate: "2024-02-01T09:45:00Z",
    fileSize: 51200, // 50KB
    fileType: "text/plain",
    uploadedBy: "admin",
  },
  {
    id: "4",
    fileName: "training-data.csv",
    uploadDate: "2024-02-10T16:20:00Z",
    fileSize: 10485760, // 10MB
    fileType: "text/csv",
    uploadedBy: "admin",
  },
  {
    id: "5",
    fileName: "bot-responses.json",
    uploadDate: "2024-02-15T11:00:00Z",
    fileSize: 256000, // 250KB
    fileType: "application/json",
    uploadedBy: "admin",
  },
]

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

function getFileIcon(fileType: string) {
  if (fileType.includes("pdf")) return "📄"
  if (fileType.includes("word") || fileType.includes("document")) return "📝"
  if (fileType.includes("text")) return "📄"
  if (fileType.includes("csv") || fileType.includes("spreadsheet")) return "📊"
  if (fileType.includes("json")) return "🔧"
  return "📁"
}

export function DocumentsTable() {
  const [documents, setDocuments] = useState<Document[]>(mockDocuments)
  const [searchTerm, setSearchTerm] = useState("")
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [deleteDocumentId, setDeleteDocumentId] = useState<string | null>(null)

  const filteredDocuments = documents.filter((doc) => doc.fileName.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleDeleteDocument = (documentId: string) => {
    setDocuments(documents.filter((doc) => doc.id !== documentId))
    setDeleteDocumentId(null)
  }

  const handleUploadComplete = (newDocument: Omit<Document, "id">) => {
    const document: Document = {
      ...newDocument,
      id: Date.now().toString(),
    }
    setDocuments([document, ...documents])
    setIsUploadModalOpen(false)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Documents</CardTitle>
              <CardDescription>Manage uploaded documents and files for your bot</CardDescription>
            </div>
            <Button onClick={() => setIsUploadModalOpen(true)} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Upload New Document
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>File Name</TableHead>
                  <TableHead>Upload Date</TableHead>
                  <TableHead>File Size</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Uploaded By</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocuments.map((document) => (
                  <TableRow key={document.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getFileIcon(document.fileType)}</span>
                        {document.fileName}
                      </div>
                    </TableCell>
                    <TableCell>{new Date(document.uploadDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{formatFileSize(document.fileSize)}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{document.fileType.split("/")[1]?.toUpperCase() || "Unknown"}</Badge>
                    </TableCell>
                    <TableCell>{document.uploadedBy}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Download className="mr-2 h-4 w-4" />
                            Download
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => setDeleteDocumentId(document.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredDocuments.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              {searchTerm ? "No documents found matching your search." : "No documents uploaded yet."}
            </div>
          )}
        </CardContent>
      </Card>

      <UploadDocumentModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadComplete={handleUploadComplete}
      />

      <AlertDialog open={!!deleteDocumentId} onOpenChange={() => setDeleteDocumentId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the document from your bot's knowledge base.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteDocumentId && handleDeleteDocument(deleteDocumentId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
