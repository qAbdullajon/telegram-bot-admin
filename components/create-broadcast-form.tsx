"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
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
import { Upload, X, Send, Clock, ImageIcon, Users, Crown, UserX } from "lucide-react"
import { cn } from "@/lib/utils"

interface BroadcastData {
  image?: File
  caption: string
  audience: "all" | "subscribed" | "non-subscribed"
  schedule: "now" | "later"
  scheduledDate?: string
  scheduledTime?: string
}

export function CreateBroadcastForm() {
  const [formData, setFormData] = useState<BroadcastData>({
    caption: "",
    audience: "all",
    schedule: "now",
  })
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleImageUpload = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      setFormData({ ...formData, image: file })
      const reader = new FileReader()
      reader.onload = (e) => setImagePreview(e.target?.result as string)
      reader.readAsDataURL(file)
      setErrors({ ...errors, image: "" })
    } else {
      setErrors({ ...errors, image: "Please select a valid image file" })
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageUpload(e.dataTransfer.files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleImageUpload(e.target.files[0])
    }
  }

  const removeImage = () => {
    setFormData({ ...formData, image: undefined })
    setImagePreview(null)
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.caption.trim()) {
      newErrors.caption = "Caption is required"
    }

    if (formData.schedule === "later") {
      if (!formData.scheduledDate) {
        newErrors.scheduledDate = "Scheduled date is required"
      }
      if (!formData.scheduledTime) {
        newErrors.scheduledTime = "Scheduled time is required"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setShowConfirmDialog(true)
    }
  }

  const handleConfirmSend = async () => {
    setIsSending(true)
    setShowConfirmDialog(false)

    // Simulate sending process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSending(false)
    // Reset form
    setFormData({
      caption: "",
      audience: "all",
      schedule: "now",
    })
    setImagePreview(null)
  }

  const getAudienceInfo = () => {
    switch (formData.audience) {
      case "all":
        return { count: "2,847", label: "All Users", icon: Users }
      case "subscribed":
        return { count: "573", label: "Subscribed Users", icon: Crown }
      case "non-subscribed":
        return { count: "2,274", label: "Non-Subscribed Users", icon: UserX }
      default:
        return { count: "0", label: "Unknown", icon: Users }
    }
  }

  const audienceInfo = getAudienceInfo()

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Create New Broadcast</CardTitle>
          <CardDescription>Send a message to your bot users with optional image and scheduling</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image Upload */}
            <div className="space-y-2">
              <Label>Image (Optional)</Label>
              {!imagePreview ? (
                <div
                  className={cn(
                    "relative border-2 border-dashed rounded-lg p-6 text-center transition-colors",
                    dragActive
                      ? "border-primary bg-primary/5"
                      : "border-muted-foreground/25 hover:border-muted-foreground/50",
                    errors.image && "border-destructive",
                  )}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Drop your image here, or click to browse</p>
                    <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                  </div>
                  <Input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleFileSelect}
                    accept="image/*"
                  />
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={imagePreview || "/placeholder.svg"}
                    alt="Preview"
                    className="w-full max-w-md rounded-lg border"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={removeImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
              {errors.image && <p className="text-sm text-destructive">{errors.image}</p>}
            </div>

            {/* Caption */}
            <div className="space-y-2">
              <Label htmlFor="caption">Caption/Text *</Label>
              <Textarea
                id="caption"
                placeholder="Enter your broadcast message..."
                value={formData.caption}
                onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                className={errors.caption ? "border-destructive" : ""}
                rows={4}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{formData.caption.length} characters</span>
                <span>Recommended: 100-300 characters</span>
              </div>
              {errors.caption && <p className="text-sm text-destructive">{errors.caption}</p>}
            </div>

            {/* Audience Selection */}
            <div className="space-y-3">
              <Label>Audience Selection</Label>
              <RadioGroup
                value={formData.audience}
                onValueChange={(value: "all" | "subscribed" | "non-subscribed") =>
                  setFormData({ ...formData, audience: value })
                }
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="all" id="all" />
                  <Label htmlFor="all" className="flex items-center gap-2 cursor-pointer">
                    <Users className="h-4 w-4" />
                    All Users
                    <Badge variant="outline">2,847 users</Badge>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="subscribed" id="subscribed" />
                  <Label htmlFor="subscribed" className="flex items-center gap-2 cursor-pointer">
                    <Crown className="h-4 w-4" />
                    Subscribed Users
                    <Badge variant="outline">573 users</Badge>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="non-subscribed" id="non-subscribed" />
                  <Label htmlFor="non-subscribed" className="flex items-center gap-2 cursor-pointer">
                    <UserX className="h-4 w-4" />
                    Non-Subscribed Users
                    <Badge variant="outline">2,274 users</Badge>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Schedule Options */}
            <div className="space-y-3">
              <Label>Schedule Options</Label>
              <RadioGroup
                value={formData.schedule}
                onValueChange={(value: "now" | "later") => setFormData({ ...formData, schedule: value })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="now" id="now" />
                  <Label htmlFor="now" className="flex items-center gap-2 cursor-pointer">
                    <Send className="h-4 w-4" />
                    Send Now
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="later" id="later" />
                  <Label htmlFor="later" className="flex items-center gap-2 cursor-pointer">
                    <Clock className="h-4 w-4" />
                    Schedule for Later
                  </Label>
                </div>
              </RadioGroup>

              {formData.schedule === "later" && (
                <div className="grid grid-cols-2 gap-4 ml-6">
                  <div className="space-y-2">
                    <Label htmlFor="scheduledDate">Date</Label>
                    <Input
                      id="scheduledDate"
                      type="date"
                      value={formData.scheduledDate || ""}
                      onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                      className={errors.scheduledDate ? "border-destructive" : ""}
                      min={new Date().toISOString().split("T")[0]}
                    />
                    {errors.scheduledDate && <p className="text-sm text-destructive">{errors.scheduledDate}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="scheduledTime">Time</Label>
                    <Input
                      id="scheduledTime"
                      type="time"
                      value={formData.scheduledTime || ""}
                      onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                      className={errors.scheduledTime ? "border-destructive" : ""}
                    />
                    {errors.scheduledTime && <p className="text-sm text-destructive">{errors.scheduledTime}</p>}
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button type="submit" disabled={isSending} className="flex items-center gap-2">
                {formData.schedule === "now" ? <Send className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                {isSending ? "Sending..." : formData.schedule === "now" ? "Send Broadcast" : "Schedule Broadcast"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Broadcast</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3">
                <p>Are you sure you want to send this broadcast?</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <audienceInfo.icon className="h-4 w-4" />
                    <span>
                      <strong>Audience:</strong> {audienceInfo.label} ({audienceInfo.count} users)
                    </span>
                  </div>
                  {formData.schedule === "later" && (
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>
                        <strong>Scheduled:</strong> {formData.scheduledDate} at {formData.scheduledTime}
                      </span>
                    </div>
                  )}
                  {formData.image && (
                    <div className="flex items-center gap-2">
                      <ImageIcon className="h-4 w-4" />
                      <span>
                        <strong>Image:</strong> Included
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmSend}>
              {formData.schedule === "now" ? "Send Now" : "Schedule"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
