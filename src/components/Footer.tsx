const Footer = () => {
  return (
    <footer className="py-8 bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} Portfolio. All rights reserved.
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Made with ❤️ using React + TypeScript + Tailwind CSS
        </p>
      </div>
    </footer>
  )
}

export default Footer
