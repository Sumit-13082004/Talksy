import React from 'react'
import { useSendRequest } from '../hooks/useSendRequest.js';

const MeetNewLearner = ({ users }) => {
    const { mutate: sendRequest, data, isLoading, isError, error, isSuccess } = useSendRequest();

    // There are some issues:
    // 1. There is a typo in the function name ("Reqeust" instead of "Request").
    // 2. `sendRequest` should receive a user id (usually a string or number), but the component currently passes a user object.
    // 3. The `onSuccess` option is incorrectly provided as an object, but react-query expects a callback function.
    // 4. No actual logic in onSuccess.

    // Here is the improved version:
    const handleSendRequest = (requestId) => {
        console.log("Hiii");
        sendRequest(requestId, {
            onSuccess: () => {
                toast.success("✅ Friend request sent successfully!");
            },
            onError: (error) => {
                toast.error(`❌ Failed to send request: ${error.message}`);
            },
        });
    }

    return (
        <div>
            <div className="my-8 ml-4">
                <h1 className="text-3xl font-bold text-primary mb-2">
                    Meet New Learners
                </h1>
                <p className="text-base text-base-content/70 max-w-xl">
                    Discover perfect language exchange partners based on your profile
                </p>
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-full md:max-w-7xl mx-auto my-8 px-4">
                {users && users.length > 0 ? users.map((user, idx) => (
                    <div key={user.id || idx} className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body items-center text-center">
                            <img
                                src={user.profilePic || 'https://via.placeholder.com/100'}
                                alt={`${user.fullName || "User"} Profile`}
                                className="w-24 h-24 rounded-full object-cover mb-3"
                            />
                            <h3 className="text-lg font-semibold">{user.fullName}</h3>
                            <p className="text-sm text-base-content/70">
                                {user.location || "Unknown location"}
                            </p>

                            <div className="my-2">
                                <span className="badge badge-info mx-1">
                                    Native: {user.nativeLanguage || "Unknown"}
                                </span>
                                <span className="badge badge-secondary mx-1">
                                    Learning: {user.learningLanguage || "Unknown"}
                                </span>
                            </div>

                            <div className="my-2 mb-4 min-h-[44px] text-base-content/80">
                                <em>{user.bio || "No bio available."}</em>
                            </div>

                            {/* 
                              isSuccess is likely not correct for each user. 
                              Typically, isSuccess refers to the last mutation (sendRequest) in a shared hook, 
                              so it will be true for ALL buttons after any request succeeds. 
                              Per-user state is better with e.g. a set of IDs sent this session, or returned user.friendsRequests/sentRequests.
                            */}

                            <button
                                onClick={() => handleSendRequest(user._id)}
                                disabled={isLoading}
                                className={`btn w-full mt-auto 
                                ${isLoading ? "btn-disabled" : "btn-primary"}`}
                            >
                                {isLoading ? "Sending..." : "Send Request"}
                            </button>

                        </div>
                    </div>
                )) : (
                    <div className="col-span-full text-center text-base-content/60">
                        No learners found.
                    </div>
                )}
            </div>



        </div>
    )
}

export default MeetNewLearner