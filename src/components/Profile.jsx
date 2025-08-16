// src/components/Profile.jsx
import { useEffect, useState } from "react";
import { auth, storage, db } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function Profile({ user }) {
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    const fetchImage = async () => {
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setImageUrl(data.photoURL || user.photoURL);
        } else {
          setImageUrl(user.photoURL);
        }
      }
    };

    fetchImage();
  }, [user]);

  const handleUpload = async () => {
    if (!image || !user) return;

    const storageRef = ref(storage, `profileImages/${user.uid}.jpg`);
    await uploadBytes(storageRef, image);
    const downloadURL = await getDownloadURL(storageRef);

    await setDoc(doc(db, "users", user.uid), {
      photoURL: downloadURL,
      displayName: user.displayName || "Faculty",
      email: user.email,
    });

    setImageUrl(downloadURL);
    alert("Profile updated!");
  };

  return (
    <div className="flex items-center gap-2">
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Profile"
          className="w-10 h-10 rounded-full object-cover border border-gray-400"
        />
      )}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        className="text-sm"
      />
      <button
        onClick={handleUpload}
        className="bg-indigo-500 text-white text-xs px-2 py-1 rounded hover:bg-indigo-600"
      >
        Upload
      </button>
    </div>
  );
}
