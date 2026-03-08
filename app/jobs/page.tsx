'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Briefcase, MapPin, DollarSign, Building2, ArrowRight, Filter } from 'lucide-react';
import Link from 'next/link';

export default function JobsPage() {
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const jobs = [
    {
      id: 1,
      title: 'Security Analyst',
      company: 'Google Cloud',
      location: 'Remote',
      salary: '$120k - $160k',
      level: 'intermediate',
      description: 'Monitor and analyze security events, respond to incidents.',
      postedDate: '2 days ago',
    },
    {
      id: 2,
      title: 'Penetration Tester',
      company: 'HackerOne',
      location: 'San Francisco, CA',
      salary: '$150k - $200k',
      level: 'advanced',
      description: 'Conduct security assessments and penetration tests.',
      postedDate: '1 day ago',
    },
    {
      id: 3,
      title: 'SOC Analyst',
      company: 'Microsoft',
      location: 'Redmond, WA',
      salary: '$100k - $140k',
      level: 'intermediate',
      description: 'Monitor security operations center and respond to threats.',
      postedDate: '3 days ago',
    },
    {
      id: 4,
      title: 'Junior Security Engineer',
      company: 'Amazon',
      location: 'Remote',
      salary: '$110k - $150k',
      level: 'beginner',
      description: 'Support security initiatives and implement security controls.',
      postedDate: '5 days ago',
    },
    {
      id: 5,
      title: 'Incident Response Specialist',
      company: 'Mandiant',
      location: 'Arlington, VA',
      salary: '$130k - $170k',
      level: 'advanced',
      description: 'Lead incident response operations and forensic investigations.',
      postedDate: '4 days ago',
    },
    {
      id: 6,
      title: 'Cloud Security Engineer',
      company: 'AWS',
      location: 'Seattle, WA',
      salary: '$140k - $180k',
      level: 'intermediate',
      description: 'Design and implement cloud security solutions.',
      postedDate: '1 week ago',
    },
    {
      id: 7,
      title: 'Security Operations Manager',
      company: 'Cisco',
      location: 'San Jose, CA',
      salary: '$160k - $220k',
      level: 'advanced',
      description: 'Manage security operations team and strategy.',
      postedDate: '1 week ago',
    },
    {
      id: 8,
      title: 'Vulnerability Manager',
      company: 'Qualys',
      location: 'Remote',
      salary: '$120k - $160k',
      level: 'intermediate',
      description: 'Manage vulnerability assessment and remediation programs.',
      postedDate: '2 days ago',
    },
  ];

  const levels = [
    { id: 'all', label: 'All Levels' },
    { id: 'beginner', label: 'Entry Level' },
    { id: 'intermediate', label: 'Mid Level' },
    { id: 'advanced', label: 'Senior' },
  ];

  const filteredJobs = jobs.filter((job) => {
    const levelMatch = selectedLevel === 'all' || job.level === selectedLevel;
    const searchMatch = 
      searchTerm === '' ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    return levelMatch && searchMatch;
  });

  return (
    <main className="min-h-screen bg-background cyber-grid">
      <Header />

      <div className="pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-glow mb-4">Cybersecurity Jobs</h1>
            <p className="text-muted-foreground text-lg">
              Find your next cybersecurity career opportunity
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8 space-y-6">
            {/* Search */}
            <div>
              <input
                type="text"
                placeholder="Search by job title or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Level Filter */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">Experience Level</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {levels.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setSelectedLevel(level.id)}
                    className={`px-6 py-2 rounded-lg font-medium transition-all ${
                      selectedLevel === level.id
                        ? 'bg-primary text-primary-foreground glow-neon'
                        : 'bg-card border border-border text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <div className="text-sm text-muted-foreground">
              Showing {filteredJobs.length} of {jobs.length} positions
            </div>
          </div>

          {/* Jobs List */}
          <div className="space-y-6 mb-12">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all glow-neon-blue group"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  {/* Left Section */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition mb-2">
                      {job.title}
                    </h3>

                    {/* Company and Metadata */}
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-foreground">
                        <Building2 className="w-4 h-4 text-primary" />
                        <span className="font-medium">{job.company}</span>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <DollarSign className="w-4 h-4" />
                          {job.salary}
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 text-sm">{job.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-muted rounded-full text-xs text-muted-foreground capitalize">
                        {job.level} Level
                      </span>
                      <span className="px-3 py-1 bg-muted rounded-full text-xs text-muted-foreground">
                        {job.postedDate}
                      </span>
                    </div>
                  </div>

                  {/* Right Section */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={`https://www.google.com/search?q=${encodeURIComponent(job.title)} ${encodeURIComponent(job.company)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary/10 w-full sm:w-auto"
                      >
                        Learn More
                      </Button>
                    </a>
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-neon w-full sm:w-auto">
                      Apply Now
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">No jobs found matching your criteria</p>
              <Button
                onClick={() => {
                  setSelectedLevel('all');
                  setSearchTerm('');
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Clear Filters
              </Button>
            </div>
          )}

          {/* Info Section */}
          <div className="bg-card border border-border rounded-xl p-8 glow-neon-blue mt-16 text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Apply?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Complete your cybersecurity training with our premium courses to stand out to employers. Get your professional certificate today!
            </p>
            <Link href="/premium">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 glow-neon-pink">
                Get Premium Certificate
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
