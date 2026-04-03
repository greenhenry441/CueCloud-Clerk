'use client';
import React from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { createCheckIn } from '../actions';

const initialState = {
  message: ''
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" aria-disabled={pending} className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 btn-primary">
      {pending ? 'Checking In...' : 'Check In'}
    </button>
  );
}

const CheckInPage = () => {
  const [state, formAction] = useFormState(createCheckIn, initialState);


  const ministries = [
    'Sunday Service',
    'Youth Group',
    "Children's Ministry",
    'Worship Team',
    'Volunteer Staff',
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 card">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Church Check-In</h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Fill in the details below to check in
          </p>
        </div>
        <form action={formAction} className="mt-8 space-y-6">
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input id="name" name="name" type="text" required className="form-input rounded-t-md" placeholder="Name" />
            </div>
            <div>
              <label htmlFor="age" className="sr-only">Age</label>
              <input id="age" name="age" type="number" required className="form-input" placeholder="Age" />
            </div>
            <div>
              <label htmlFor="ministry" className="sr-only">Ministry</label>
              <select id="ministry" name="ministry" defaultValue={'Sunday Service'} className="form-input rounded-b-md">
                {ministries.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <SubmitButton />
          </div>
        </form>
        {state.message && (
          <div className={`rounded-md ${state.message.includes('Success') ? 'bg-green-50' : 'bg-red-50'} p-4 mt-4`}>
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className={`h-5 w-5 ${state.message.includes('Success') ? 'text-green-400' : 'text-red-400'}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className={`text-sm font-medium ${state.message.includes('Success') ? 'text-green-800' : 'text-red-800'}`}>{state.message}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckInPage;
