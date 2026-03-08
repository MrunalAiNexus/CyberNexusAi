import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-primary mb-4">CyberAcademy</h3>
            <p className="text-muted-foreground text-sm">Master cybersecurity from basics to advanced with AI-powered learning.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/lessons" className="hover:text-primary transition-colors">Lessons</Link></li>
              <li><Link href="/assignments" className="hover:text-primary transition-colors">Assignments</Link></li>
              <li><Link href="/jobs" className="hover:text-primary transition-colors">Jobs</Link></li>
              <li><Link href="/premium" className="hover:text-primary transition-colors">Premium</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><a href="https://v0-mrunal-urankar-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Portfolio</a></li>
              <li><Link href="/certificates" className="hover:text-primary transition-colors">Certificates</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span>📧</span>
                <a href="mailto:tc.mrunal@gmail.com" className="hover:text-primary transition-colors">tc.mrunal@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">&copy; 2026 CyberAcademy. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/login" className="text-sm text-muted-foreground hover:text-primary transition-colors">Login</Link>
            <Link href="/premium" className="text-sm text-muted-foreground hover:text-primary transition-colors">Upgrade to Premium</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
