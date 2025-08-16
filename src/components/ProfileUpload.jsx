// src/components/ProfileUpload.jsx
import { useEffect, useState } from "react";
import { auth, storage, db } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, setDoc, getDoc } from "firebase/firestore";

export default function ProfileUpload() {
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  const user = auth.currentUser;

  // 🔄 Load profile image on mount
  useEffect(() => {
    const fetchProfileImage = async () => {
      if (user) {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data.photoURL) {
            setImageUrl(data.photoURL);
          } else if (user.photoURL) {
            // fallback to Google profile
            setImageUrl(user.photoURL);
          }
        } else if (user.photoURL) {
          // No Firestore doc, but Google login has profile
          setImageUrl(user.photoURL);
        }
      }
    };
    fetchProfileImage();
  }, [user]);

  // 📤 Handle file upload
  const handleUpload = async () => {
    if (!image || !user) return;

    const imageRef = ref(storage, `profileImages/${user.uid}.jpg`);
    await uploadBytes(imageRef, image);
    const url = await getDownloadURL(imageRef);

    // Save to Firestore
    await setDoc(doc(db, "users", user.uid), {
      photoURL: url,
      displayName: user.displayName || "Faculty",
      email: user.email,
    });

    setImageUrl(url);
    alert("Profile image uploaded!");
  };

  return (
    <div className="mt-4">
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover mb-2"
        />
      )}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        className="mb-2"
      />
      <button
        onClick={handleUpload}
        className="bg-blue-600 text-white px-4 py-1 rounded"
      >
        Upload Profile
      </button>
    </div>
  );
}
