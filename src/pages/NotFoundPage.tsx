import { Link } from 'react-router-dom';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { Sparkles, ArrowLeft } from 'lucide-react';
import { NOT_FOUND_PAGE_TEXT } from '../constants/text/notFoundPage';

export function NotFoundPage() {
  return (
    <div className="py-32 bg-[#FAFAFD] dark:bg-[#080612] text-center min-h-[70vh] transition-colors">
      <Container size="sm">
        <div className="w-16 h-16 rounded-2xl bg-purple-100 dark:bg-purple-950/70 text-purple-600 dark:text-purple-400 flex items-center justify-center mx-auto mb-6">
          <Sparkles className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white mb-2">{NOT_FOUND_PAGE_TEXT.heading}</h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-8">{NOT_FOUND_PAGE_TEXT.subtitle}</p>
        <Link to="/">
          <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            {NOT_FOUND_PAGE_TEXT.returnHome}
          </Button>
        </Link>
      </Container>
    </div>
  );
}
