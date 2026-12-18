import { Trophy, Award, Target, Star, ExternalLink } from 'lucide-react';
import Section from './Section';

const Achievements = () => {
  const codingProfiles = [
    {
      platform: 'LeetCode',
      status: 'Knight (Max Rating: 1943)',
      problems: '1000+ problems solved',
      achievement: 'Ranked 610th out of 20,000+ participants in Biweekly Contest 126',
      link: 'https://leetcode.com/u/hkbindal/'
    },
    {
      platform: 'CodeChef',
      status: '3★ Coder (Max Rating: 1707)',
      problems: '500+ problems attempted',
      achievement: 'Consistent performer in monthly contests',
      link: 'https://www.codechef.com/users/oye_harsh'
    },
    {
      platform: 'Codeforces',
      status: 'Rated 1282',
      problems: '400+ problems completed',
      achievement: 'Focused on core algorithms and problem-solving',
      link: 'https://codeforces.com/profile/Hkbindal'
    },
    {
      platform: 'GeeksForGeeks',
      status: 'Active Contributor',
      problems: '450+ DSA problems',
      achievement: 'Enhanced mastery in core CS fundamentals',
      link: 'https://www.geeksforgeeks.org/user/bindalharsh025/'
    }
  ];

  const competitions = [
    {
      title: 'Finalist - 3v3 ShowDown',
      description: 'Team-based competitive programming event hosted by IIIT Surat',
      icon: Trophy
    },
    {
      title: '37th Rank - CodeRush',
      description: 'Coding competition at IIIT Surat',
      icon: Award
    },
    {
      title: '610th Rank - LeetCode Contest',
      description: 'Out of 20,000+ global participants in Biweekly Contest 126',
      icon: Target
    }
  ];

  return (
    <Section id="achievements" title="Achievements & Certifications" tinted>
      <div className="relative overflow-hidden rounded-2xl bg-gold text-ink p-8 sm:p-10 mb-16">
        <Award
          className="hidden sm:block absolute right-6 -bottom-12 text-ink/10"
          size={240}
          aria-hidden="true"
        />
        <div className="relative">
          <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
            Extra Mile Maestro Award
          </h3>
          <p className="text-xl font-bold mb-1">PharmEasy</p>
          <p className="text-lg font-medium max-w-lg">
            Awarded for ownership and contributions beyond core responsibilities.
          </p>
        </div>
      </div>

      <div className="mb-16">
        <h3 className="flex items-center gap-3 text-2xl font-semibold mb-8">
          <Trophy className="text-gold" size={28} />
          Competition Highlights
        </h3>
        <div className="grid md:grid-cols-3 gap-10">
          {competitions.map(({ title, description, icon: Icon }) => (
            <div key={title} className="border-t-2 border-gold pt-5">
              <Icon className="text-gold mb-3" size={24} />
              <h4 className="text-xl font-bold mb-1">{title}</h4>
              <p className="text-muted">{description}</p>
            </div>
          ))}
        </div>
      </div>

      <h3 className="flex items-center gap-3 text-2xl font-semibold mb-8">
        <Star className="text-gold" size={28} />
        Coding Profiles
      </h3>
      <div className="grid lg:grid-cols-[19rem_1fr] gap-10 lg:gap-16 items-start">
        <div className="rounded-2xl bg-ink p-8">
          <h4 className="font-semibold mb-2">Total Problems Solved</h4>
          <p className="font-display text-7xl font-extrabold text-gold mb-3">2350+</p>
          <p className="text-muted">Across all competitive programming platforms</p>
        </div>
        <div>
          {codingProfiles.map((profile) => (
            <a
              key={profile.platform}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid sm:grid-cols-[14rem_1fr_auto] gap-x-6 gap-y-2 items-center border-t border-line first:border-t-0 py-5 first:pt-0"
            >
              <div>
                <h4 className="text-xl font-bold group-hover:text-gold transition-colors">
                  {profile.platform}
                </h4>
                <p className="font-medium text-leaf">{profile.status}</p>
              </div>
              <div>
                <p className="font-medium">{profile.problems}</p>
                <p className="text-sm text-muted">{profile.achievement}</p>
              </div>
              <ExternalLink
                size={20}
                className="hidden sm:block text-muted group-hover:text-gold transition-colors"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Achievements;
