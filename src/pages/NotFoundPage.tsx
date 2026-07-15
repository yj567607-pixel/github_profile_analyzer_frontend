import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search } from 'lucide-react';
import { Button } from '../components/common/Button';

function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
        <motion.div initial={{ y: -20 }} animate={{ y: 0 }} className="text-9xl font-bold gradient-text mb-4">404</motion.div>
        <h1 className="text-2xl font-bold mb-2">Page Not Found</h1>
        <p className="text-muted-foreground mb-8 max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/">
            <Button variant="outline"><Home className="h-4 w-4 mr-2" /> Home</Button>
          </Link>
          <Link to="/search">
            <Button><Search className="h-4 w-4 mr-2" /> Search</Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default NotFoundPage;
