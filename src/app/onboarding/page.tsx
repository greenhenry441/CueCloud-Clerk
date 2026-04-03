'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';

const OnboardingPage = () => {
  const [churchName, setChurchName] = useState('');
  const [churchAddress, setChurchAddress] = useState('');
  const [adminUsername, setAdminUsername] = useState('');
  const [user] = useAuthState(auth);
  const router = useRouter();

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      try {
        await setDoc(doc(db, 'churches', user.uid), {
          name: churchName,
          address: churchAddress,
          adminUsername: adminUsername,
        });
        router.push('/');
      } catch (error) {
        console.error('Error writing document: ', error);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full space-y-8 card">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Welcome! Let&apos;s get your church set up.</h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleContinue}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="church-name">Church Name</label>
              <input id="church-name" name="church-name" type="text" required value={churchName} onChange={(e) => setChurchName(e.target.value)} className="form-input rounded-t-md" placeholder="Your church's name" />
            </div>
            <div>
              <label htmlFor="church-address">Church Address</label>
              <input id="church-address" name="church-address" type="text" required value={churchAddress} onChange={(e) => setChurchAddress(e.target.value)} className="form-input" placeholder="Your church's address" />
            </div>
            <div className="pt-4">
              <h3 className="text-lg font-medium leading-6 text-gray-900">Create an Admin Account</h3>
            </div>
            <div>
              <label htmlFor="admin-username">Admin Username</label>
              <input id="admin-username" name="admin-username" type="text" required value={adminUsername} onChange={(e) => setAdminUsername(e.target.value)} className="form-input" placeholder="Admin username" />
            </div>
          </div>

          <div>
            <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 btn-primary">
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OnboardingPage;
