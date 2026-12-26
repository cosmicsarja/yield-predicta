import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, Loader2, Upload, User, Trash2, MapPin, BarChart3 } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { loadProfile, saveProfile } from "@/lib/local-profile";
import { fetchPredictionStats } from "@/lib/dashboard-data";

const MAX_AVATAR_BYTES = 2 * 1024 * 1024;

const Profile = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [totalPredictions, setTotalPredictions] = useState(0);
  const [profile, setProfile] = useState({
    full_name: "",
    farm_location: "",
    farm_size: "",
  });

  useEffect(() => {
    const data = loadProfile();
    setProfile({
      full_name: data.full_name,
      farm_location: data.farm_location,
      farm_size: data.farm_size,
    });
    setAvatarUrl(data.avatar_url);
    fetchPredictionStats().then((stats) => setTotalPredictions(stats.totalPredictions)).catch(() => {});
  }, []);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = e.target.files?.[0];
      if (!file) return;

      if (file.size > MAX_AVATAR_BYTES) {
        toast.error("Please choose an image smaller than 2 MB");
        return;
      }

      setUploading(true);
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error("Failed to read file"));
        reader.readAsDataURL(file);
      });

      setAvatarUrl(dataUrl);
      saveProfile({ avatar_url: dataUrl });
      toast.success("Profile photo updated");
    } catch (error: any) {
      toast.error(error?.message || "Failed to upload photo");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl("");
    saveProfile({ avatar_url: "" });
    toast.success("Profile photo removed");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      saveProfile({
        full_name: profile.full_name.trim(),
        farm_location: profile.farm_location.trim(),
        farm_size: profile.farm_size.trim(),
        avatar_url: avatarUrl,
      });
      toast.success("Profile saved");
    } catch {
      toast.error("Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <User className="h-7 w-7 text-primary" />
          Profile
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your farm details used to personalize weather and dashboard insights
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="shadow-soft">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Default Location</p>
              <p className="font-semibold text-sm truncate">
                {profile.farm_location || "Not set"}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent/10">
              <BarChart3 className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Saved Predictions</p>
              <p className="font-semibold text-sm">{totalPredictions}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-base">Profile Photo</CardTitle>
          <CardDescription>Stored locally in your browser (max 2 MB)</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row items-center gap-5">
          <Avatar className="h-24 w-24 border">
            <AvatarImage src={avatarUrl} alt="Profile" />
            <AvatarFallback>
              <User className="h-10 w-10 text-muted-foreground" />
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              id="avatar"
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
            />
            <Button variant="outline" size="sm" disabled={uploading} asChild>
              <label htmlFor="avatar" className="cursor-pointer gap-1.5 inline-flex items-center">
                {uploading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    Upload Photo
                  </>
                )}
              </label>
            </Button>
            {avatarUrl && (
              <Button variant="ghost" size="sm" onClick={handleRemoveAvatar} className="text-destructive gap-1.5">
                <Trash2 className="h-4 w-4" />
                Remove
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-base">Farm Information</CardTitle>
          <CardDescription>Update your name, location, and acreage</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name</Label>
              <Input
                id="full_name"
                type="text"
                value={profile.full_name}
                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                placeholder="Your full name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="farm_location">Farm Location</Label>
              <Input
                id="farm_location"
                type="text"
                value={profile.farm_location}
                onChange={(e) => setProfile({ ...profile, farm_location: e.target.value })}
                placeholder="City, State (used to auto-load weather)"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="farm_size">Farm Size (hectares)</Label>
              <Input
                id="farm_size"
                type="number"
                step="0.01"
                min="0"
                value={profile.farm_size}
                onChange={(e) => setProfile({ ...profile, farm_size: e.target.value })}
                placeholder="e.g., 5.5"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/dashboard")}
                disabled={saving}
              >
                Back to Dashboard
              </Button>
              <Button type="submit" disabled={saving} className="gap-1.5">
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;
