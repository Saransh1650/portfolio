export interface MediaItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
}

export type ProjectCategory = 'flutter' | 'react-native' | 'swift' | 'blockchain' | 'react' | 'python';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  // Extra categories this project also shows up under (beyond its primary one).
  extraCategories?: ProjectCategory[];
  technologies: string[];
  image: string;
  media?: MediaItem[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Finora - Investment Advisor',
    description: 'A modern iOS app for smart investment management, built with SwiftUI and integrated with AI insights.',
    longDescription: 'Finora is a modern iOS app for smart investment management, built with SwiftUI. It leverages Supabase for backend services and integrates Google Gemini for AI-powered insights, providing users with intelligent investment recommendations.',
    category: 'swift',
    technologies: ['Swift', 'SwiftUI', 'Supabase', 'Google Gemini AI', 'Core Data'],
    image: '/projects/finora.jpg',
    media: [
      { type: 'video', src: '/media/finora/1.mp4', poster: '/media/finora/1.poster.jpg' },
      { type: 'video', src: '/media/finora/2.mp4', poster: '/media/finora/2.poster.jpg' },
      { type: 'video', src: '/media/finora/3.mp4', poster: '/media/finora/3.poster.jpg' },
      { type: 'video', src: '/media/finora/4.mp4', poster: '/media/finora/4.poster.jpg' },
      { type: 'video', src: '/media/finora/5.mp4', poster: '/media/finora/5.poster.jpg' },
      { type: 'video', src: '/media/finora/6.mp4', poster: '/media/finora/6.poster.jpg' },
      { type: 'image', src: '/media/finora/7.jpg' },
      { type: 'image', src: '/media/finora/8.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/Finora',
    featured: true,
  },
  {
    id: '2',
    title: 'iOS HealthSync',
    description: 'iOS app that tracks health metrics using Apple\'s HealthKit framework and nutritional information.',
    longDescription: 'This iOS app allows users to track their health metrics using Apple\'s HealthKit framework and retrieve nutritional information for specified foods using an external API, providing comprehensive health monitoring.',
    category: 'swift',
    technologies: ['Swift', 'SwiftUI', 'HealthKit', 'REST API', 'SwiftData'],
    image: '/projects/health-sync.jpg',
    media: [
      { type: 'video', src: '/media/health-sync/4.mp4', poster: '/media/health-sync/4.poster.jpg' },
      { type: 'video', src: '/media/health-sync/5.mp4', poster: '/media/health-sync/5.poster.jpg' },
      { type: 'video', src: '/media/health-sync/6.mp4', poster: '/media/health-sync/6.poster.jpg' },
      { type: 'image', src: '/media/health-sync/7.jpg' },
      { type: 'image', src: '/media/health-sync/8.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/iOS_-HealthSync',
    featured: true,
  },
  // Flutter Projects
  {
    id: '3',
    title: 'NFT MarketPlace',
    description: 'Flutter-based app that empowers users to create, buy, and explore unique Non-Fungible Tokens (NFTs) on the blockchain.',
    longDescription: 'This Flutter-based app empowers users to create, buy, and explore unique Non-Fungible Tokens (NFTs) on the blockchain. Whether you\'re an artist looking to mint your first NFT or a collector searching for the next masterpiece, this app has you covered. Features WalletConnect integration for seamless Web3 interactions.',
    category: 'flutter',
    technologies: ['Flutter', 'Dart', 'WalletConnect', 'Web3', 'Blockchain'],
    image: '/projects/nft-marketplace.jpg',
    media: [
      { type: 'video', src: '/media/nft-marketplace/5.mp4', poster: '/media/nft-marketplace/5.poster.jpg' },
      { type: 'video', src: '/media/nft-marketplace/6.mp4', poster: '/media/nft-marketplace/6.poster.jpg' },
      { type: 'video', src: '/media/nft-marketplace/7.mp4', poster: '/media/nft-marketplace/7.poster.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/NFT_MarketPlace',
    featured: true,
  },
  {
    id: '4',
    title: 'Flutter ArCore Earth',
    description: 'Create an engaging and immersive Augmented Reality experience with AR Earth sphere using Flutter and ARCore.',
    longDescription: 'An augmented reality application that displays interactive 3D Earth models using Flutter and ARCore technology for immersive geographical exploration. Augmented Reality blends virtual objects with the real world to create captivating experiences.',
    category: 'flutter',
    technologies: ['Flutter', 'Dart', 'ARCore', '3D Graphics', 'AR'],
    image: '/projects/flutter-arcore.jpg',
    media: [
      { type: 'video', src: '/media/arcore-earth/1.mp4', poster: '/media/arcore-earth/1.poster.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/Flutter_ArCore_Earth',
    featured: true,
  },
  {
    id: '5',
    title: 'Flutter FilmXplorer MovieDatabase',
    description: 'A captivating movie database application developed using Flutter, powered by the TMDB API.',
    longDescription: 'FilmXplore is a captivating movie database application developed using Flutter, powered by the TMDB API and REST API. With FilmXplore, you can delve into the exciting world of movies and TV shows right at your fingertips.',
    category: 'flutter',
    technologies: ['Flutter', 'Dart', 'TMDB API', 'REST API', 'Movie Database'],
    image: '/projects/movie-database.jpg',
    media: [
      { type: 'image', src: '/media/filmxplorer/1.jpg' },
      { type: 'image', src: '/media/filmxplorer/2.jpg' },
      { type: 'video', src: '/media/filmxplorer/3.mp4', poster: '/media/filmxplorer/3.poster.jpg' },
      { type: 'image', src: '/media/filmxplorer/4.jpg' },
      { type: 'image', src: '/media/filmxplorer/5.jpg' },
      { type: 'video', src: '/media/filmxplorer/6.mp4', poster: '/media/filmxplorer/6.poster.jpg' },
      { type: 'image', src: '/media/filmxplorer/7.jpg' },
      { type: 'image', src: '/media/filmxplorer/8.jpg' },
      { type: 'video', src: '/media/filmxplorer/9.mp4', poster: '/media/filmxplorer/9.poster.jpg' },
      { type: 'image', src: '/media/filmxplorer/10.jpg' },
      { type: 'image', src: '/media/filmxplorer/11.jpg' },
      { type: 'image', src: '/media/filmxplorer/12.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/Flutter_FilmXplorer_MovieDatabase',
    featured: false,
  },
  {
    id: '6',
    title: 'Flutter Chatting Application',
    description: 'A real-time chatting group application made with Flutter and Firebase for authentication and storage.',
    longDescription: 'A chatting group made with flutter, firebase as authentication and storage. The app works in real time and send and deletes messages with seamless user experience.',
    category: 'flutter',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Real-time Database', 'Authentication'],
    image: '/projects/flutter-chat.jpg',
    media: [
      { type: 'image', src: '/media/flutter-chat/1.jpg' },
      { type: 'image', src: '/media/flutter-chat/2.jpg' },
      { type: 'image', src: '/media/flutter-chat/3.jpg' },
      { type: 'image', src: '/media/flutter-chat/4.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/Flutter_chatting_application',
    featured: false,
  },
  {
    id: '14',
    title: 'Blockchain Social Media',
    description: 'Web3 Social media app made using Flutter and WalletConnect, with smart contracts using Solidity.',
    longDescription: 'Web3 Social media app made using flutter and WalletConnect, with smart contract made using Solidity. Combines social networking with blockchain technology for decentralized social interactions.',
    category: 'blockchain',
    extraCategories: ['flutter'],
    technologies: ['Flutter', 'Solidity', 'Web3', 'WalletConnect', 'Smart Contracts'],
    image: '/projects/blockchain-social.jpg',
    media: [
      { type: 'video', src: '/media/blockchain-social/1.mp4', poster: '/media/blockchain-social/1.poster.jpg' },
      { type: 'video', src: '/media/blockchain-social/2.mp4', poster: '/media/blockchain-social/2.poster.jpg' },
      { type: 'video', src: '/media/blockchain-social/3.mp4', poster: '/media/blockchain-social/3.poster.jpg' },
      { type: 'video', src: '/media/blockchain-social/4.mp4', poster: '/media/blockchain-social/4.poster.jpg' },
      { type: 'video', src: '/media/blockchain-social/5.mp4', poster: '/media/blockchain-social/5.poster.jpg' },
      { type: 'video', src: '/media/blockchain-social/6.mp4', poster: '/media/blockchain-social/6.poster.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/blockchain_social_media',
    featured: true,
  },

  {
    id: '9',
    title: '3D Draw App Swift',
    description: 'A SwiftUI-based drawing application for iOS, featuring 3D drawing capabilities with ARKit.',
    longDescription: 'A SwiftUI-based drawing application for iOS, featuring 3D drawing capabilities using ARKit technology for immersive creative experiences on iPhone and iPad.',
    category: 'swift',
    technologies: ['Swift', 'SwiftUI', 'ARKit', '3D Graphics', 'iOS Native'],
    image: '/projects/3d-draw.jpg',
    media: [
      { type: 'video', src: '/media/3d-draw/3.mp4', poster: '/media/3d-draw/3.poster.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/3D_draw_app_swift',
    featured: true,
  },
  {
    id: '10',
    title: 'iOS Task Manager App',
    description: 'iOS Task manager app that helps users stay organized with Firebase integration.',
    longDescription: 'iOS Task manager app that helps to stay organised with task creation, editing, and completion tracking. Built with SwiftUI and Firebase for real-time synchronization across devices.',
    category: 'swift',
    technologies: ['Swift', 'SwiftUI', 'Firebase', 'Firestore', 'Authentication'],
    image: '/projects/ios-tasks.jpg',
    media: [
      { type: 'video', src: '/media/ios-tasks/1.mp4', poster: '/media/ios-tasks/1.poster.jpg' },
      { type: 'video', src: '/media/ios-tasks/2.mp4', poster: '/media/ios-tasks/2.poster.jpg' },
      { type: 'video', src: '/media/ios-tasks/3.mp4', poster: '/media/ios-tasks/3.poster.jpg' },
      { type: 'video', src: '/media/ios-tasks/4.mp4', poster: '/media/ios-tasks/4.poster.jpg' },
      { type: 'image', src: '/media/ios-tasks/5.jpg' },
      { type: 'image', src: '/media/ios-tasks/6.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/iOS_Task_Manager_app',
    featured: false,
  },

  // React Native Projects
  {
    id: '11',
    title: 'Crypto Price Tracking',
    description: 'Real-time cryptocurrency price tracking mobile app with portfolio management features.',
    longDescription: 'A React Native application for tracking cryptocurrency prices in real-time with portfolio management, price alerts, and market analysis features powered by live market data.',
    category: 'react-native',
    technologies: ['React Native', 'JavaScript', 'Crypto APIs', 'Real-time Data'],
    image: '/projects/crypto-tracker.jpg',
    media: [
      { type: 'video', src: '/media/crypto-tracker/1.mp4', poster: '/media/crypto-tracker/1.poster.jpg' },
      { type: 'video', src: '/media/crypto-tracker/2.mp4', poster: '/media/crypto-tracker/2.poster.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/crpto_price_tracking-react-native',
    featured: true,
  },
  {
    id: '12',
    title: 'React Todo App',
    description: 'A simple and clean Todo application built with React Native framework.',
    longDescription: 'A simple and plane Todo App made using React-Native framework, featuring task management, local storage, and clean user interface for productivity enhancement.',
    category: 'react-native',
    technologies: ['React Native', 'JavaScript', 'React Hooks', 'Local Storage'],
    image: '/projects/react-todo.jpg',
    media: [
      { type: 'video', src: '/media/react-todo/1.mp4', poster: '/media/react-todo/1.poster.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/React-Todo-App',
    featured: false,
  },
  {
    id: '13',
    title: 'React Native Jobs Search',
    description: 'A job search application built with React Native for finding employment opportunities.',
    longDescription: 'A comprehensive job search application built with React Native, allowing users to search, filter, and apply for jobs with an intuitive mobile interface.',
    category: 'react-native',
    technologies: ['React Native', 'JavaScript', 'Job APIs', 'Search Functionality'],
    image: '/projects/jobs-search.jpg',
    media: [
      { type: 'video', src: '/media/jobs-search/1.mp4', poster: '/media/jobs-search/1.poster.jpg' },
    ],
    githubUrl: 'https://github.com/Saransh1650/react_native_jobs_search',
    featured: false,
  },

  // Blockchain/Web3 Projects
  {
    id: '8',
    title: 'IPFS with Flutter',
    description: 'Learn to integrate IPFS (InterPlanetary File System) with Flutter for decentralized storage.',
    longDescription: 'A comprehensive guide and implementation to integrate IPFS with Flutter for decentralized file storage solutions, demonstrating Web3 storage capabilities.',
    category: 'flutter',
    technologies: ['Flutter', 'Dart', 'IPFS', 'Web3', 'Decentralized Storage'],
    image: '/projects/ipfs-flutter.jpg',
    githubUrl: 'https://github.com/Saransh1650/IPFS-with-Flutter',
    featured: false,
  },
  {
    id: '15',
    title: 'Arbitrage Trading Bot',
    description: "Arbitrage trading is a strategy that takes advantage of price differences of the same asset across different markets or exchanges.",
    longDescription: 'An intelligent trading bot that identifies and executes arbitrage opportunities across multiple cryptocurrency exchanges for profit maximization using advanced algorithms.',
    category: 'python',
    technologies: ['Python', 'Trading Algorithms', 'Automation'],
    image: '/projects/arbitrage-bot.jpg',
    githubUrl: 'https://github.com/Saransh1650/arbitrage_trading',
    featured: true,
  },
  {
    id: '16',
    title: 'Sentimental Trading',
    description: 'AI-powered sentiment analysis for cryptocurrency trading using social media and news sources.',
    longDescription: 'A sophisticated trading system that analyzes market sentiment from social media and news sources to make informed cryptocurrency trading decisions using natural language processing.',
    category: 'python',
    technologies: ['Python', 'NLP', 'Machine Learning', 'Sentiment Analysis', 'Trading'],
    image: '/projects/sentiment-trading.jpg',
    githubUrl: 'https://github.com/Saransh1650/sentimental_trading',
    featured: true,
  },
  {
    id: '17',
    title: 'NFT Smart Contract',
    description: 'Smart contracts for NFT creation and trading built with Solidity.',
    longDescription: 'Comprehensive smart contracts built with Solidity for NFT minting, trading, and marketplace functionality on the Ethereum blockchain.',
    category: 'blockchain',
    technologies: ['Solidity', 'Ethereum', 'Smart Contracts', 'NFT Standards'],
    image: '/projects/nft-contract.jpg',
    githubUrl: 'https://github.com/Saransh1650/nft_smart_contract',
    featured: false,
  },
  {
    id: '18',
    title: 'SocialMedia Smart Contract',
    description: 'Smart contracts for decentralized social media platform built with Solidity.',
    longDescription: 'Decentralized social media smart contracts built with Solidity, enabling user interactions, content posting, and social features on the blockchain.',
    category: 'blockchain',
    technologies: ['Solidity', 'Smart Contracts', 'Decentralized Social Media'],
    image: '/projects/social-contract.jpg',
    githubUrl: 'https://github.com/Saransh1650/SocialMedia_smart_contract',
    featured: false,
  },
];

const countIn = (id: ProjectCategory) =>
  projects.filter(p => p.category === id || p.extraCategories?.includes(id)).length;

export const categories = [
  { id: 'swift', label: 'Swift', count: countIn('swift') },
  { id: 'flutter', label: 'Flutter', count: countIn('flutter') },
  { id: 'react-native', label: 'React Native', count: countIn('react-native') },
  { id: 'blockchain', label: 'Blockchain', count: countIn('blockchain') },
  { id: 'python', label: 'Python', count: countIn('python') },
];