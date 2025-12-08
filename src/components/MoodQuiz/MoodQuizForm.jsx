import QuizQuestion from "./MoodQuizQuestion";
import QuizOption from "./MoodQuizOption";

const MoodQuizForm = ({ handleRadioChange ,handleSubmit,error}) => {
  return (
    <section>
      <div className="body-container">
        <form id="mood-quiz-form" onSubmit={handleSubmit}>
          <QuizQuestion legend="1. How are you feeling right now?">
            <QuizOption
              name="current-mood"
              id="mood-happy"
              value="happy"
              dataMoods="energetic,social,adventure"
              title="Happy & Energetic"
              description="Ready for a lively experience."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="current-mood"
              id="mood-stressed"
              value="stressed"
              dataMoods="relax,calm,peaceful"
              title="Stressed & Tired"
              description="In need of a peaceful escape."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="current-mood"
              id="mood-curious"
              value="curious"
              dataMoods="cultural,adventure,sophisticated"
              title="Curious & Inspired"
              description="Looking for something new."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="current-mood"
              id="mood-calm"
              value="calm"
              dataMoods="calm,peaceful,natural"
              title="Calm & Content"
              description="Wanting a serene setting."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
          </QuizQuestion>

          <QuizQuestion legend="2. What's the primary goal of your trip?">
            <QuizOption
              name="trip-goal"
              id="goal-relax"
              value="relax"
              dataMoods="relax,calm"
              title="A relaxing getaway"
              description="To unwind and recharge."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="trip-goal"
              id="goal-adventure"
              value="adventure"
              dataMoods="adventure,energetic"
              title="Adventure and exploration"
              description="To discover new things."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="trip-goal"
              id="goal-business"
              value="business"
              dataMoods="focused,professional"
              title="Business and work"
              description="To be productive and efficient."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="trip-goal"
              id="goal-romance"
              value="romance"
              dataMoods="romantic,intimate"
              title="A romantic escape"
              description="To connect with a loved one."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
          </QuizQuestion>

          <QuizQuestion legend="3. Who are you traveling with?">
            <QuizOption
              name="travel-companion"
              id="companion-solo"
              value="solo"
              dataMoods="adventurous,focused,peaceful"
              title="Just me, myself, and I"
              description="A solo journey of discovery."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="travel-companion"
              id="companion-partner"
              value="partner"
              dataMoods="romantic,intimate,relax"
              title="My partner"
              description="A special trip for two."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="travel-companion"
              id="companion-family"
              value="family"
              dataMoods="energetic,natural,relax"
              title="The whole family"
              description="Fun for all ages."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.962a3.752 3.752 0 01-4.498 2.57M18 18.72A9.094 9.094 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632zM12 12.75a3.75 3.75 0 110-7.5 3.75 3.75 0 010 7.5z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="travel-companion"
              id="companion-friends"
              value="friends"
              dataMoods="social,energetic,urban"
              title="My friends"
              description="Making memories together."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.962a3.752 3.752 0 01-4.498 2.57M18 18.72A9.094 9.094 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632zM12 12.75a3.75 3.75 0 110-7.5 3.75 3.75 0 010 7.5z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
          </QuizQuestion>

          <QuizQuestion legend="4. What's your ideal daily pace?">
            <QuizOption
              name="daily-pace"
              id="pace-packed"
              value="packed"
              dataMoods="energetic,adventure,social"
              title="Action-packed"
              description="From dawn until dusk."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="daily-pace"
              id="pace-balanced"
              value="balanced"
              dataMoods="cultural,sophisticated,calm"
              title="A healthy balance"
              description="A few key plans, lots of free time."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 9h16.5m-16.5 6.75h16.5"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="daily-pace"
              id="pace-spontaneous"
              value="spontaneous"
              dataMoods="relax,peaceful,natural"
              title="Spontaneous"
              description="Just going with the flow."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="daily-pace"
              id="pace-relaxing"
              value="relaxing"
              dataMoods="pampered,relax,intimate"
              title="Total relaxation"
              description="Mostly at the hotel or resort."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
          </QuizQuestion>

          <QuizQuestion legend="5. How would you describe your ideal evening?">
            <QuizOption
              name="evening-ideal"
              id="evening-quiet"
              value="quiet"
              dataMoods="calm,peaceful"
              title="A quiet night in"
              description="With a good book or movie."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.253v11.494m-9-5.747h18"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="evening-ideal"
              id="evening-nightlife"
              value="nightlife"
              dataMoods="energetic,social"
              title="Exploring the nightlife"
              description="Bars, music, and city lights."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="evening-ideal"
              id="evening-luxury"
              value="luxury"
              dataMoods="pampered,relax"
              title="A luxurious spa treatment"
              description="Followed by room service."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="evening-ideal"
              id="evening-gourmet"
              value="gourmet"
              dataMoods="sophisticated,indulgent"
              title="A gourmet meal"
              description="At a top-rated restaurant."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
          </QuizQuestion>

          <QuizQuestion legend="6. What kind of scenery are you craving?">
            <QuizOption
              name="scenery-craving"
              id="scenery-city"
              value="city"
              dataMoods="urban,modern,social"
              title="Bustling cityscapes"
              description="Among skyscrapers and lights."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="scenery-craving"
              id="scenery-beach"
              value="beach"
              dataMoods="natural,calm,relax"
              title="Serene beaches"
              description="Ocean views and sandy shores."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.737 16.95l.263-2.953M16.263 16.95l-.263-2.953m-4.013-4.013L12 3.055 13.013 7.987l4.932 1.013-4.932 1.013L12 15l-1.013-4.987-4.932-1.013 4.932-1.013z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="scenery-craving"
              id="scenery-mountains"
              value="mountains"
              dataMoods="natural,adventurous,peaceful"
              title="Lush mountains"
              description="Fresh air and hiking trails."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
            <QuizOption
              name="scenery-craving"
              id="scenery-historic"
              value="historic"
              dataMoods="cultural,romantic,sophisticated"
              title="Historic streets"
              description="Charming and cultural architecture."
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                  />
                </svg>
              }
              onChange={handleRadioChange}
            />
          </QuizQuestion>

          <div className="quiz-submit-section">
            <button type="submit" id="quiz-submit-button">
              Find Your Hotel
            </button>
            <p id="quiz-error-message">{error}</p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default MoodQuizForm;
