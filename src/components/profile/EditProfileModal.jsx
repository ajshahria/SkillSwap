"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@heroui/react";
import { toast } from "sonner";
import { updateProfile } from "@/lib/actions/users";

export default function EditProfileModal({ user }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const isFreelancer = user.role === "freelancer";

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const changes = { name: form.get("name") };
    // Sent only when edited: older photos are site-relative paths, which the API does not accept as input.
    if (form.get("image") !== (user.image || "")) changes.image = form.get("image");
    if (isFreelancer) {
      changes.title = form.get("title");
      changes.bio = form.get("bio");
      changes.skills = form.get("skills").split(",").map((skill) => skill.trim()).filter(Boolean);
      if (form.get("hourlyRate")) changes.hourlyRate = Number(form.get("hourlyRate"));
    }
    setLoading(true);
    const { error } = await updateProfile(user._id, changes);
    setLoading(false);
    if (error) return toast.error(error);
    toast.success("Profile saved");
    setOpen(false);
    router.refresh();
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-primary">Edit profile</button>
      <Modal.Backdrop isOpen={open} onOpenChange={setOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-lg">
            <Modal.CloseTrigger />
            <Modal.Header><Modal.Heading>Edit profile</Modal.Heading></Modal.Header>
            <Modal.Body>
              <form id="profile-form" onSubmit={handleSubmit} className="space-y-4 p-1">
                <label className="block text-sm font-medium text-ink">Name<input name="name" required minLength={2} maxLength={80} defaultValue={user.name} className="field mt-1.5" /></label>
                <label className="block text-sm font-medium text-ink">Photo link<input name="image" defaultValue={user.image || ""} placeholder="https://" className="field mt-1.5" /></label>
                {isFreelancer && (
                  <>
                    <label className="block text-sm font-medium text-ink">What you do<input name="title" maxLength={100} defaultValue={user.title} placeholder="Frontend developer" className="field mt-1.5" /></label>
                    <label className="block text-sm font-medium text-ink">Skills, separated by commas<input name="skills" defaultValue={user.skills?.join(", ")} placeholder="React, Accessibility" className="field mt-1.5" /></label>
                    <label className="block text-sm font-medium text-ink">Hourly rate (USD)<input name="hourlyRate" type="number" min="1" defaultValue={user.hourlyRate} className="field mt-1.5" /></label>
                    <label className="block text-sm font-medium text-ink">About you<textarea name="bio" rows={4} maxLength={1000} defaultValue={user.bio} className="field mt-1.5" /></label>
                  </>
                )}
              </form>
            </Modal.Body>
            <Modal.Footer>
              <button type="button" onClick={() => setOpen(false)} className="btn btn-outline">Cancel</button>
              <button type="submit" form="profile-form" disabled={loading} className="btn btn-primary">{loading ? "Saving…" : "Save"}</button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </>
  );
}
