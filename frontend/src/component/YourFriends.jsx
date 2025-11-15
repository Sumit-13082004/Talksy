import React from 'react'

const YourFriends = ({ friends }) => {
    return (
        <div>
            <div className="my-8 ml-4">
                <h1 className="text-3xl font-bold text-primary mb-2">
                    Your Friends
                </h1>
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-full md:max-w-7xl mx-auto my-8 px-4">
                {friends && friends.length > 0 ? friends.map((friend, idx) => (
                    <div key={friend.id || idx} className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body items-center text-center">
                            <img
                                src={friend.profilePic || 'https://via.placeholder.com/100'}
                                alt={`${friend.fullName || "friend"} Profile`}
                                className="w-24 h-24 rounded-full object-cover mb-3"
                            />
                            <h3 className="text-lg font-semibold">{friend.fullName}</h3>
                            <p className="text-sm text-base-content/70">
                                {friend.location || "Unknown location"}
                            </p>

                            <div className="my-2">
                                <span className="badge badge-info mx-1">
                                    Native: {friend.nativeLanguage || "Unknown"}
                                </span>
                                <span className="badge badge-secondary mx-1">
                                    Learning: {friend.learningLanguage || "Unknown"}
                                </span>
                            </div>

                            <div className="my-2 mb-4 min-h-[44px] text-base-content/80">
                                <em>{friend.bio || "No bio available."}</em>
                            </div>

                            <button className="btn btn-primary w-full mt-auto">
                                Send Request
                            </button>
                        </div>
                    </div>
                )) : (
                    <div className="col-span-full text-center text-base-content/60">
                        No Friends found.
                    </div>
                )}
            </div>
        </div>
    )
}

export default YourFriends