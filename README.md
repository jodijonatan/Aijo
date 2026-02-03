# AIJO

AIJO is an innovative AI-powered chat application built with Expo and React Native. It leverages the Meta-Llama-3-8B-Instruct model from Hugging Face to provide intelligent conversational experiences across mobile and web platforms.

## Features

- **AI-Powered Conversations**: Engage in natural language chats with an advanced AI model.
- **Cross-Platform Support**: Runs seamlessly on iOS, Android, and web using Expo.
- **Modern UI Components**: Includes custom chat bubble components for an intuitive user interface.
- **File-Based Routing**: Utilizes Expo Router for efficient navigation and tab-based structure.
- **Real-Time Interactions**: Asynchronous communication with Hugging Face API for responsive AI responses.

## Technologies Used

- **Framework**: Expo SDK (~54.0.33)
- **Language**: TypeScript
- **UI Library**: React Native (0.81.5)
- **Navigation**: Expo Router (~6.0.23) with React Navigation
- **AI Integration**: Hugging Face API (Meta-Llama-3-8B-Instruct model)
- **State Management**: React hooks and AsyncStorage for data persistence
- **Styling**: Expo Vector Icons, custom components
- **Development Tools**: ESLint, TypeScript compiler

## Prerequisites

Before running this project, ensure you have the following installed:

- Node.js (version 18 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- A Hugging Face account with an API token

## Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/jodijonatan/Aijo.git
   cd Aijo
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory and add your Hugging Face API token:
   ```
   EXPO_PUBLIC_HF_TOKEN=your_hugging_face_token_here
   ```

## Usage

1. **Start the development server**:

   ```bash
   npm start
   ```

2. **Run on specific platforms**:
   - Android: `npm run android`
   - iOS: `npm run ios`
   - Web: `npm run web`

3. **Open in Expo Go**:
   Scan the QR code displayed in the terminal with the Expo Go app on your mobile device.

## Configuration

- **Hugging Face Token**: Obtain your token from [Hugging Face](https://huggingface.co/settings/tokens) and set it in the `.env` file as `EXPO_PUBLIC_HF_TOKEN`.
- **App Settings**: Modify `app.json` for app-specific configurations like icons, splash screens, and platform-specific settings.

## Project Structure

```
aijo/
├── app/                    # Main application code (file-based routing)
│   └── (tabs)/            # Tab-based navigation
├── assets/                # Static assets (images, icons)
├── components/            # Reusable React components
│   └── ChatBubble.js     # Chat bubble component
├── services/              # API services and utilities
│   └── ai.js             # Hugging Face AI integration
├── app.json               # Expo app configuration
├── package.json           # Dependencies and scripts
└── tsconfig.json          # TypeScript configuration
```

## Contributing

We welcome contributions to AIJO! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Expo](https://expo.dev) for the excellent React Native framework
- [Hugging Face](https://huggingface.co) for providing powerful AI models
- [Meta](https://ai.meta.com/llama/) for the Llama language models

## Contact

For questions or support, please open an issue on GitHub or contact the development team.

---

Built with ❤️ using Expo and React Native
