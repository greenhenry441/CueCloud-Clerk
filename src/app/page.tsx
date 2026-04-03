'use client';
import React from 'react';
import Link from 'next/link';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useDocumentData } from 'react-firebase-hooks/firestore';
import { auth, db } from '@/lib/firebase';
import { doc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';

const HomePage = () => {
  const [user, loadingUser] = useAuthState(auth);
  const churchDocRef = user ? doc(db, 'churches', user.uid) : null;
  const [churchData, loadingChurchData] = useDocumentData(churchDocRef);

  const handleSignOut = async () => {
    await signOut(auth);
  };

  if (loadingUser || loadingChurchData) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-50">
        <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
          <h1 className="text-6xl font-bold text-gray-900">
            Welcome to <span className="text-primary">Church Check-In</span>
          </h1>
          <p className="mt-3 text-2xl text-gray-600">A modern solution for a seamless congregation experience.</p>
          <div className="flex space-x-4 mt-6">
            <Link href="/signin" className="btn-primary text-xl px-6 py-3">
              Sign In
            </Link>
            <Link href="/signup" className="btn-secondary text-xl px-6 py-3">
              Sign Up
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-50">
      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        {churchData && (
          <h1 className="text-5xl font-bold text-gray-900">
            Welcome to <span className="text-primary">{churchData.name}</span>
          </h1>
        )}
        <p className="mt-3 text-2xl text-gray-600">Your central hub for managing check-ins.</p>
        <div className="mt-10">
          <button onClick={handleSignOut} className="btn-secondary text-xl px-6 py-3">
            Sign Out
          </button>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
