import React from 'react'
import { useGetFriends } from '../hooks/useGetFriends.js';
import { useGetUsers } from '../hooks/useGetUsers.js';
import MeetNewLearner from '../component/MeetNewLearner.jsx';
import YourFriends from '../component/YourFriends.jsx';

const HomePage = () => {
  // Use the useGetFriends hook here

  const { data: friends, isLoading, error } = useGetFriends();
  const { data: users, isLoading: usersLoading, error: usersError } = useGetUsers();
  // console.log(users);
  return (
    <div className='overflow-auto space-y-4'>
      {/* Friends Section */}
      {isLoading && <p className='text-primary'>Loading friends...</p>}
      {error && <p className="text-red-500">Failed to load friends.</p>}
      {!isLoading && !error && <YourFriends friends={friends} />}

      {/* Users Section */}
      {usersLoading && <p className='text-primary'>Loading learners...</p>}
      {usersError && <p className="text-red-500">Failed to load learners.</p>}
      {!usersLoading && !usersError && <MeetNewLearner users={users} />}
    </div>
  )
}

export default HomePage