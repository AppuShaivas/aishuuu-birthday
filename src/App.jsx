
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ArrowDown } from "lucide-react";
import "./index.css";


const BACKGROUND_PHOTOS = [
  "/images/bg1 (2).jpg",
  "/images/bg2.jpg",
  "/images/bg3.jpg",
  "/images/bg4.jpg",
];

function OpeningScreen({ onOpen }) {
  const [backgroundIndex, setBackgroundIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBackgroundIndex(
        (prev) => (prev + 1) % BACKGROUND_PHOTOS.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section
      className="opening-screen"
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 1.2 }}
    >
      {/* Background image slideshow */}
      <div className="opening-background-slideshow">
        <AnimatePresence mode="sync">
          <motion.div
            key={BACKGROUND_PHOTOS[backgroundIndex]}
            className="opening-background-image"
            style={{
              backgroundImage: `url("${BACKGROUND_PHOTOS[backgroundIndex]}")`,
            }}
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1.03 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 2.5, ease: "easeInOut" },
              scale: { duration: 6, ease: "linear" },
            }}
          />
        </AnimatePresence>
      </div>

      {/* Crimson cinematic overlay */}
      <div className="crimson-background" />

      {/* Golden particles */}
      <div className="gold-particles">
        {Array.from({ length: 35 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 8) * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Opening content */}
      <motion.div
        className="opening-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        <Sparkles className="top-sparkle" size={30} />

        <p className="opening-small">
          A LITTLE WORLD MADE FOR YOU
        </p>

        <h1>
          AISHU<span>UUU</span>
        </h1>

        <div className="gold-line" />

        <p className="opening-date">
          27 · 12 · 2026
        </p>

        <p className="opening-message">
          Today, the universe celebrates someone special.
        </p>

        <motion.button
          className="surprise-button"
          onClick={onOpen}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
        >
          <Heart size={17} />
          OPEN YOUR SURPRISE
          <Sparkles size={16} />
        </motion.button>

        <p className="bottom-note">
          MADE WITH LOVE, JUST FOR YOU
        </p>
      </motion.div>
    </motion.section>
  );
}





function BirthdayHero() {
  const photos = [
    "/images/aishuuu.jpg",
    "/images/aishuuu2.jpg",
    "/images/aishuuu3.jpg",
    "/images/aishuuu4.JPG",
    "/images/aishuuu5.jpg",
  ];

  const [currentPhoto, setCurrentPhoto] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPhoto((prev) => (prev + 1) % photos.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" id="home">
      <div className="hero-glow" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <p className="hero-eyebrow">
          ✦ A SPECIAL DAY FOR A SPECIAL SOUL ✦
        </p>

        <h2>
          Happy Birthday,
          <span>Aishuuu ❤️</span>
        </h2>

        <p className="hero-description">
          Some people make the world more beautiful just by being in it.
          And you, my dear, are one of those rare people.
        </p>

        <motion.div
          className="hero-photo-frame"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="photo-inner-frame">
            <AnimatePresence mode="wait">
              <motion.img
                key={photos[currentPhoto]}
                src={photos[currentPhoto]}
                alt={`Aishuuu memory ${currentPhoto + 1}`}
                className="hero-photo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
              />
            </AnimatePresence>
          </div>

          <div className="photo-frame-caption">
            A LITTLE PIECE OF HAPPINESS ♡
          </div>

          <div className="photo-dots">
            {photos.map((photo, index) => (
              <button
                key={photo}
                type="button"
                className={currentPhoto === index ? "active" : ""}
                onClick={() => setCurrentPhoto(index)}
                aria-label={`Show picture ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        <p className="hero-bottom-text">
          MAY YOUR DAY BE AS BEAUTIFUL AS YOUR HEART
        </p>

        <motion.div
          className="hero-scroll"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <ArrowDown size={22} />
          <span>SCROLL TO EXPLORE</span>
        </motion.div>
      </motion.div>

      <div className="floating-heart heart-one">♥</div>
      <div className="floating-heart heart-two">♡</div>
      <div className="floating-heart heart-three">♥</div>
    </section>
  );
}



function Panda({ type, message, gift = false }) {
  return (
    <motion.div
      className="panda-card"
      whileHover={{ y: -12, scale: 1.04 }}
      transition={{ type: "spring", stiffness: 180 }}
    >
      <div className={`panda-doll ${type}`}>
        {gift && (
          <motion.div
            className="panda-gift"
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span>🎁</span>
          </motion.div>
        )}

        <motion.div
          className="panda-arm panda-arm-left"
          animate={{ rotate: type === "waving" ? [0, -45, 0] : [-8, 8, -8] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />

        <motion.div
          className="panda-arm panda-arm-right"
          animate={{ rotate: type === "hugging" ? [-25, 25, -25] : [8, -8, 8] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />

        <div className="panda-body">
          <div className="panda-belly" />
        </div>

        <div className="panda-head">
          <div className="panda-ear left-ear" />
          <div className="panda-ear right-ear" />

          <div className="panda-eye left-eye"><span /></div>
          <div className="panda-eye right-eye"><span /></div>

          <div className="panda-blush left-blush" />
          <div className="panda-blush right-blush" />

          <div className="panda-nose" />
          <div className="panda-mouth" />

          {type === "lovely" && (
            <motion.div
              className="panda-head-heart"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              ♥
            </motion.div>
          )}
        </div>

        <div className="panda-foot left-foot" />
        <div className="panda-foot right-foot" />

        {type === "lovely" && (
          <motion.div
            className="panda-floating-heart"
            animate={{ y: [0, -22, -40], opacity: [1, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ♥
          </motion.div>
        )}
      </div>

      <h3>{message}</h3>
    </motion.div>
  );
}

function PandaWorld() {
  return (
    <section className="panda-world" id="pandas">
      <motion.div
        className="panda-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="panda-subtitle">A LITTLE WORLD OF CUTENESS</span>

        <h2>
          Welcome to <span>Panda World ♡</span>
        </h2>

        <p>
          Because I know how much you love pandas,
          I brought a few little friends just for you.
        </p>
      </motion.div>

      <motion.div
        className="panda-artwork"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        <img
          src="/images/panda-world.png"
          alt="Three adorable plush pandas celebrating Aishuuu's birthday"
        />
      </motion.div>

      <motion.div
        className="panda-bottom-message"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Heart size={22} />
        <p>Even pandas know you're someone special!</p>
        <span>MADE WITH LOTS OF LOVE ♡</span>
      </motion.div>
    </section>
  );
}


function MemoriesGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const memories = [
  {
    image: "/images/memory1.jpg",
    title: "That Beautiful Smile",
    caption: "A smile that makes everything better.",
    quote: "I wish you could see yourself through my eyes, even just for a moment. You would see someone incredibly beautiful, someone whose smile makes ordinary days feel special. No matter how many pictures I take, I could never capture how much happiness that smile brings into my heart."
  },
  {
    image: "/images/memory2.jpg",
    title: "Little Moments",
    caption: "The simplest moments become special with you.",
    quote: "It's funny how the smallest moments become the memories we treasure the most. The random conversations, silly laughter and little things we do together mean more to me than you could ever imagine. I hope we keep creating these beautiful little memories for a lifetime."
  },
  {
    image: "/images/memory3.jpg",
    title: "My Favourite Person",
    caption: "Some memories deserve to last forever.",
    quote: "Out of all the people in this world, I'm so grateful that I got to know you. You have become such a special part of my life, and your presence makes even an ordinary day feel different. If I could choose my favourite person all over again, my answer would still be you."
  },
  {
    image: "/images/memory4.jpg",
    title: "Beautiful Memories",
    caption: "Every picture has a story of its own.",
    quote: "Every time I look at this picture, I am reminded of how beautiful it is to have someone who makes life feel so meaningful. I wish I could pause every happy moment and live in it a little longer. These photographs may capture a moment, but the feelings behind them will stay with me forever."
  },
  {
    image: "/images/memory7.jpg",
    title: "Endless Happiness",
    caption: "More smiles, more laughter, more us.",
    quote: "I hope life gives you a million reasons to smile, because you deserve every bit of happiness in this world. You have a beautiful way of making everything around you feel brighter. And honestly, seeing you happy is one of the simplest things that makes my heart happy too."
  },
  {
    image: "/images/memory6.jpg",
    title: "My Precious Moments",
    caption: "And I hope we make a million more.",
    quote: "I don't want these pictures to be the end of our memories. I want them to be just the beginning of countless beautiful moments waiting for us. More laughter, more adventures, more photographs and more reasons to look back and smile. If there's one thing I wish for, it's a lifetime of beautiful memories with you."
  }
];

  return (
    <section className="memories-section" id="memories">
      <motion.div
        className="memories-heading"
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <span>OUR LITTLE COLLECTION</span>
        <h2>Moments <em>to Remember</em></h2>
        <p>
          A collection of beautiful moments,
          little smiles and memories worth keeping forever.
        </p>
      </motion.div>

      <div className="memory-grid">
        {memories.map((memory, index) => (
          <motion.div
            className="memory-card"
            key={memory.image}
            initial={{
              opacity: 0,
              y: 65,
              scale: 0.92,
              rotate: index % 2 === 0 ? -3 : 3
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
              rotate: 0
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.85,
              delay: index * 0.13,
              ease: [0.22, 1, 0.36, 1]
            }}
            whileHover={{
              y: -12,
              scale: 1.035,
              rotateY: index % 2 === 0 ? 3 : -3,
              rotateX: 2,
              transition: { duration: 0.35 }
            }}
            style={{ transformPerspective: 1000 }}
            onClick={() => setSelectedPhoto(memory)}
          >
            <div className="memory-image-wrap">
              <motion.img
                src={memory.image}
                alt={memory.title}
                initial={{ scale: 1.18, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.2,
                  delay: index * 0.13 + 0.15,
                  ease: "easeOut"
                }}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "flex";
                }}
              />

              <div className="memory-placeholder">
                <span>♡</span>
                <small>Add your photo</small>
              </div>

              <div className="memory-overlay">
                <span>VIEW MEMORY ✧</span>
              </div>

              <div className="memory-shine"></div>
            </div>

            <div className="memory-caption">
              <h3>{memory.title}</h3>
              <p>{memory.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="memory-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ opacity: 0, scale: 0.8, y: 35 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 22
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="lightbox-close"
                onClick={() => setSelectedPhoto(null)}
              >
                ×
              </button>

              <div className="memory-photo-story">
  <motion.img
    src={selectedPhoto.image}
    alt={selectedPhoto.title}
    initial={{ scale: 1.08 }}
    animate={{ scale: 1 }}
    transition={{ duration: 1 }}
  />

  <div className="memory-photo-overlay">
    <span className="memory-note-label">
      ✦ A LITTLE NOTE FROM MY HEART ✦
    </span>

    <h3>{selectedPhoto.title}</h3>

    <p className="memory-photo-caption">
      {selectedPhoto.caption}
    </p>

    <p className="memory-photo-paragraph">
      {selectedPhoto.quote}
    </p>
  </div>
</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


function VideosAndMusic({ onPlayingChange }) {
  const [currentSong, setCurrentSong] = useState(0);
  const videoRefs = useRef([]);
  const songAudioRef = useRef(null);
  const autoPlayNextSongRef = useRef(false);

  const videos = [
    { title: "A Beautiful Memory", file: "/videos/special1.mp4" },
    { title: "Moments Worth Keeping", file: "/videos/special2.mp4" },
    { title: "A Little Piece of Happiness", file: "/videos/special3.mp4" },
  ];

  const songs = [
    { title: "Our First Favourite", file: "/music/song1.mp3" },
    { title: "A Song For You", file: "/music/song2.mp3" },
  ];

  useEffect(() => {
    return () => onPlayingChange?.(false);
  }, [onPlayingChange]);

  useEffect(() => {
    if (!autoPlayNextSongRef.current || !songAudioRef.current) return;
    autoPlayNextSongRef.current = false;
    songAudioRef.current.load();
    songAudioRef.current.play().catch(() => {});
  }, [currentSong]);

  const syncPlayingState = () => {
    const anyVideoPlaying = videoRefs.current.some(
      (videoEl) => videoEl && !videoEl.paused && !videoEl.ended
    );
    const songPlaying =
      Boolean(songAudioRef.current) &&
      !songAudioRef.current.paused &&
      !songAudioRef.current.ended;
    onPlayingChange?.(anyVideoPlaying || songPlaying);
  };

  const handleVideoPlay = (activeIndex) => {
    videoRefs.current.forEach((videoEl, idx) => {
      if (videoEl && idx !== activeIndex && !videoEl.paused) {
        videoEl.pause();
      }
    });
    if (songAudioRef.current && !songAudioRef.current.paused) {
      songAudioRef.current.pause();
    }
    onPlayingChange?.(true);
  };

  const handleSongPlay = () => {
    videoRefs.current.forEach((videoEl) => {
      if (videoEl && !videoEl.paused) {
        videoEl.pause();
      }
    });
    onPlayingChange?.(true);
  };

  const handleSelectSong = (index) => {
    videoRefs.current.forEach((videoEl) => {
      if (videoEl && !videoEl.paused) {
        videoEl.pause();
      }
    });

    if (index === currentSong && songAudioRef.current) {
      if (songAudioRef.current.paused) {
        songAudioRef.current.play().catch(() => {});
      } else {
        songAudioRef.current.pause();
      }
      return;
    }

    autoPlayNextSongRef.current = true;
    setCurrentSong(index);
  };

  return (
    <section className="media-section" id="music">
      <div className="media-heading">
        <span>MEMORIES THAT MOVE</span>
        <h2>Our Little <em>Movie</em></h2>
        <p>
          Some moments are too beautiful to be captured
          in just one photograph.
        </p>
      </div>

      <div className="video-grid">
        {videos.map((video, index) => (
          <motion.div
            className="video-card"
            key={video.file}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ delay: index * 0.15 }}
          >
            <video
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              src={video.file}
              controls
              preload="metadata"
              playsInline
              onPlay={() => handleVideoPlay(index)}
              onPause={syncPlayingState}
              onEnded={syncPlayingState}
            />
            <h3>{video.title}</h3>
          </motion.div>
        ))}
      </div>

      <div className="music-divider" />

      <div className="music-player" id="favorite-music">
        <motion.div
          className="music-disc"
          animate={{ rotate: 360 }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div className="disc-center">
            <Heart size={25} />
          </div>
        </motion.div>

        <span className="music-label">A PLAYLIST FOR YOU</span>

        <h2>Our Favourite <em>Songs</em></h2>

        <p className="music-description">
          Every song has a feeling. Every melody has a memory.
          These are little tunes dedicated to you.
        </p>

        <div className="song-list">
          {songs.map((song, index) => (
            <button
              key={song.file}
              type="button"
              className={`song-item ${
                currentSong === index ? "active-song" : ""
              }`}
              onClick={() => handleSelectSong(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{song.title}</span>
              <span>{currentSong === index ? "♪" : "♡"}</span>
            </button>
          ))}
        </div>

        <div className="audio-player">
          <p>NOW PLAYING: {songs[currentSong].title}</p>
          <audio
            ref={songAudioRef}
            src={songs[currentSong].file}
            controls
            preload="metadata"
            onPlay={handleSongPlay}
            onPause={syncPlayingState}
            onEnded={syncPlayingState}
          >
            Your browser does not support audio playback.
          </audio>
        </div>

        <p className="music-footer">MADE FOR YOUR SMILE ♡</p>
      </div>
    </section>
  );
}

function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="love-letter-section" id="letter">
      <motion.div
        className="letter-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span>A LITTLE SOMETHING FROM MY HEART</span>
        <h2>A Letter <em>For You</em></h2>
        <p>
          Some feelings are too beautiful to be expressed
          in just a few words.
        </p>
      </motion.div>

      {!isOpen ? (
        <motion.div
          className="envelope-container"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="envelope"
            whileHover={{ y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <div className="envelope-back" />
            <div className="envelope-flap" />
            <div className="envelope-front" />
            <div className="envelope-heart">♥</div>
            <div className="envelope-label">TO MY DEAREST AISHUUU</div>
          </motion.div>

          <p className="envelope-hint">
            YOU HAVE A LITTLE MESSAGE WAITING FOR YOU
          </p>

          <motion.button
            className="open-letter-button"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
          >
            <Heart size={16} />
            OPEN MY LETTER
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          className="letter-paper"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="letter-decoration">✧</div>
          <p className="letter-date">27 DECEMBER · A SPECIAL DAY</p>
          <h3>My Dearest Aishuuu,</h3>

          <div className="letter-body">
            <p>First of all, a very, very happy birthday to you! ❤️</p>
            <p>
              I wanted to create something different for your
              special day. Something that you could open and
              explore, and something that would remind you
              just how special you are.
            </p>
            <p>
              You bring happiness in ways that words cannot
              always explain. Your smile, your little habits,
              your love for pandas and all those tiny things
              that make you who you are — they are all precious.
            </p>
            <p>
              I hope this new year of your life brings you
              endless happiness, beautiful opportunities,
              peaceful days and countless reasons to smile.
            </p>
            <p>
              May you always keep shining, keep dreaming
              and keep being the wonderful person you are.
            </p>
            <p>
              And remember, you deserve all the love,
              happiness and beautiful surprises in this world.
            </p>
          </div>

          <div className="letter-signature">
            <p>With all my love,</p>
            <h3>Someone who thinks you're special ♡</h3>
          </div>

          <motion.div
            className="letter-final-heart"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ♥
          </motion.div>

          <button
            className="close-letter-button"
            onClick={() => setIsOpen(false)}
          >
            CLOSE LETTER
          </button>
        </motion.div>
      )}
    </section>
  );
}

function BirthdayQuotes() {
  const quotes = [
    {
      language: "ENGLISH",
      quote: "You are my favourite notification, my happiest thought and my sweetest smile.",
      translation: "Some people make ordinary days extraordinary."
    },
    {
      language: "KANNADA",
      quote: "ನಿನ್ನ ನಗು ನನ್ನ ದಿನದ ಅತ್ಯಂತ ಸುಂದರ ಕ್ಷಣ.",
      translation: "Your smile is the most beautiful moment of my day."
    },
    {
      language: "HINDI",
      quote: "तुम्हारी मुस्कान मेरी सबसे प्यारी खुशी है।",
      translation: "Your smile is my sweetest happiness."
    },
    {
      language: "ENGLISH",
      quote: "If happiness had a face, it would look a little like you.",
      translation: "Never stop being the wonderful person you are."
    },
    {
      language: "KANNADA",
      quote: "ನೀನು ಇದ್ದರೆ ಪ್ರತಿಯೊಂದು ಕ್ಷಣವೂ ವಿಶೇಷ.",
      translation: "When you're around, every moment feels special."
    },
    {
      language: "HINDI",
      quote: "तुम हमेशा ऐसे ही मुस्कुराती रहो।",
      translation: "May you always keep smiling like this."
    }
  ];

  return (
    <section className="quotes-section" id="quotes">
      <motion.div
        className="quotes-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span>WORDS FROM THE HEART</span>
        <h2>Little Words, <em>Big Feelings</em></h2>
        <p>
          Different languages, but one feeling:
          wishing you all the happiness in the world.
        </p>
      </motion.div>

      <div className="quotes-grid">
        {quotes.map((item, index) => (
          <motion.div
            className="quote-card"
            key={index}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (index % 3) * 0.15 }}
            whileHover={{ y: -8 }}
          >
            <div className="quote-symbol">“</div>
            <span className="quote-language">{item.language}</span>
            <h3>{item.quote}</h3>
            <div className="quote-line" />
            <p>{item.translation}</p>
            <div className="quote-heart">♡</div>
          </motion.div>
        ))}
      </div>

      <motion.p
        className="quotes-ending"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        NO LANGUAGE IS ENOUGH TO DESCRIBE HOW SPECIAL YOU ARE ♡
      </motion.p>
    </section>
  );
}

function BirthdayFinale() {
  const [celebrated, setCelebrated] = useState(false);

  return (
    <section className="finale-section" id="finale">
      <div className="finale-glow" />

      <motion.div
        className="finale-content"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        <span className="finale-eyebrow">THE MOST SPECIAL MOMENT</span>

        <h2>Make a <em>Wish, Aishuuu!</em></h2>

        <p className="finale-description">
          Close your eyes, make a beautiful wish
          and get ready for a little birthday magic.
        </p>

        <div className="birthday-cake">
          <div className="cake-candles">
            {[1, 2, 3].map((candle) => (
              <div className="candle" key={candle}>
                <motion.div
                  className="candle-flame"
                  animate={{
                    scale: [1, 1.15, 0.9, 1],
                    opacity: [1, 0.8, 1]
                  }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                />
              </div>
            ))}
          </div>

          <div className="cake-top" />
          <div className="cake-middle"><span>HAPPY</span></div>
          <div className="cake-bottom"><span>BIRTHDAY</span></div>
          <div className="cake-plate" />
        </div>

        {!celebrated ? (
          <motion.button
            className="celebrate-button"
            onClick={() => setCelebrated(true)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <Sparkles size={17} />
            LET'S CELEBRATE!
            <Heart size={17} />
          </motion.button>
        ) : (
          <motion.div
            className="celebration-message"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="confetti">
              {Array.from({ length: 45 }).map((_, i) => (
                <span
                  key={i}
                  style={{
                    left: `${(i * 37) % 100}%`,
                    animationDelay: `${(i % 9) * 0.2}s`
                  }}
                />
              ))}
            </div>

            <h3>HAPPIEST BIRTHDAY, AISHUUU! ❤️</h3>
            <p>
              May all your dreams come true.
              Keep smiling, keep shining and keep being you!
            </p>
            <div className="finale-hearts">♡ ♥ ♡</div>
          </motion.div>
        )}
      </motion.div>

      <div className="finale-footer">
        <span>27 · 12 · 2026</span>
        <p>CREATED WITH LOVE, JUST FOR AISHUUU</p>
        <span>FOREVER SPECIAL ♡</span>
      </div>
    </section>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "HOME", id: "home" },
    { name: "PANDAS", id: "pandas" },
    { name: "MEMORIES", id: "memories" },
    { name: "MUSIC", id: "music" },
    { name: "LETTER", id: "letter" },
    { name: "QUOTES", id: "quotes" },
    { name: "FINALE", id: "finale" }
  ];

  const goToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
    setMenuOpen(false);
  };

  return (
    <nav className="birthday-nav">
      <div className="nav-logo" onClick={() => goToSection("home")}>
        AISHUUU <span>♡</span>
      </div>

      <button
        className="nav-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        {links.map((link) => (
          <button key={link.id} onClick={() => goToSection(link.id)}>
            {link.name}
          </button>
        ))}
      </div>
    </nav>
  );
}

function GlobalBackground() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % BACKGROUND_PHOTOS.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="global-background">
      <AnimatePresence mode="sync">
        <motion.div
          key={BACKGROUND_PHOTOS[index]}
          className="global-background-image"
          style={{
            backgroundImage: `url("${BACKGROUND_PHOTOS[index]}")`,
          }}
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1.03 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="global-background-overlay" />
    </div>
  );
}

function App() {
  const [opened, setOpened] = useState(false);
  const [backgroundEnabled, setBackgroundEnabled] = useState(true);
  const [favoriteMusicVisible, setFavoriteMusicVisible] = useState(false);
  const [mediaPlaying, setMediaPlaying] = useState(false);

  const backgroundAudioRef = useRef(null);

  // Detect when the favourite music player enters the screen
  useEffect(() => {
    if (!opened) return;

    const musicSection = document.getElementById("favorite-music");
    if (!musicSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFavoriteMusicVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(musicSection);

    return () => observer.disconnect();
  }, [opened]);

  // Pause background music in the favourite music section or while a video/song plays
  useEffect(() => {
    const audio = backgroundAudioRef.current;
    if (!audio) return;

    if (opened && backgroundEnabled && !favoriteMusicVisible && !mediaPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [opened, backgroundEnabled, favoriteMusicVisible, mediaPlaying]);

  const handleOpen = () => {
    setOpened(true);
    setBackgroundEnabled(true);

    // Start playback directly from the user's button click
    if (backgroundAudioRef.current) {
      backgroundAudioRef.current.play().catch(() => {});
    }
  };

  const toggleBackgroundMusic = () => {
    const audio = backgroundAudioRef.current;

    if (backgroundEnabled) {
      setBackgroundEnabled(false);
      audio?.pause();
    } else {
      setBackgroundEnabled(true);

      if (!favoriteMusicVisible && !mediaPlaying) {
        audio?.play().catch(() => {});
      }
    }
  };

  return (
    <main className="birthday-site">
      {opened && <GlobalBackground />}
      <audio
        ref={backgroundAudioRef}
        src="/music/background.mp3"
        loop
        preload="auto"
      />

      <AnimatePresence mode="wait">
        {!opened ? (
          <OpeningScreen
            key="opening"
            onOpen={handleOpen}
          />
        ) : (
          <motion.div
            key="birthday"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navigation />
            <BirthdayHero />
            <PandaWorld />
            <MemoriesGallery />
            <VideosAndMusic onPlayingChange={setMediaPlaying} />
            <LoveLetter />
            <BirthdayQuotes />
            <BirthdayFinale />
          </motion.div>
        )}
      </AnimatePresence>

      {opened && (
        <motion.button
          className="background-music-control"
          onClick={toggleBackgroundMusic}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label={
            backgroundEnabled
              ? "Pause background music"
              : "Play background music"
          }
        >
          <span
            className={
              backgroundEnabled && !favoriteMusicVisible && !mediaPlaying
                ? "music-note-playing"
                : ""
            }
          >
            ♫
          </span>

          <small>
            {!backgroundEnabled
              ? "MUSIC OFF"
              : favoriteMusicVisible || mediaPlaying
              ? "PAUSED HERE"
              : "MUSIC ON"}
          </small>
        </motion.button>
      )}
    </main>
  );
}

export default App;
