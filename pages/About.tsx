
import React from 'react';

const About: React.FC = () => {
  const timeline = [
    { year: '2010', title: 'Founding', desc: 'Established in Islamabad to tackle industrial energy needs.' },
    { year: '2015', title: 'EV Pilot', desc: 'First "Indi-Charge" station launched on M-2 Motorway.' },
    { year: '2019', title: 'Expansion', desc: 'Opened offices in Lahore and Karachi.' },
    { year: '2024', title: 'National Grid', desc: 'Unveiling Pakistan\'s largest fast-charging network.' },
  ];

  const team = [
    { name: 'Ahmed Hassan', role: 'CEO & Founder', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhXOEoXvU3eKvLAPZbE7nJ6hPnXokq6xfXtNhMf5uOug5zPPQvE3quR8yqeYCljBPf49cQNqTbdOlEcBw2QHHq3wlQ1sevkASWxDBp8g7egSYXasO7jNc4vy59k4q_WKEXzzoKfKIh7Y3ewyP0nL7jAYSJeswdhmujtI4TO8hpYLAznKb78tMAS3OyOiRJvL4JfwrxrDhLIX3tQspzgAPBKq3-mbGtYDzttl2oivmym0oK8TX_y5hLsmb5ByLM5C6NY--lXuNjUuM' },
    { name: 'Fatima Jinnah', role: 'CTO', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgH5q4yIBniIg_8njoJpZ6XDQz43Y73jMX9MKb7jXjtDHMcRjMwgO1uKvglMzCVjkKyeXRv9zcJoEyjy3KHavllRSQ0me_dw7FpCiAT70p3bQWmBTu2MueV9bfRqjt7L_V77NQR_xGKdsj00VbbJq1PD7AYIBJvZxhtLxy-vVcH8tmPOVdP9BbyofEfVN629a9n4A0vs5pWtOomFsDnQi3gBsaZlyFLJe6rSe8hQTtViIyO9szlKlnCRQATOEn8NQvE7pmW9MuNuo' },
    { name: 'Bilal Khan', role: 'Engineering Lead', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBA1t2a3UL2q-yWEo9_KV4H2q5agCTeAZpwKO6n4AUXYvhauArF9ii__Ob10lPktMoBuk4vI6VadjrWsXz4gzBLdf5OcrkfXIGZvFuWjYtjIo53AwpIB1hph19fUWZoQxl6tMK8rB4kOGQgt2p5od_ZOLZuF0J2aDR2XPxjR9sSpxDhMSAIQmiV-RskBveHekS3zv5MxyHLtc_aTLjgMsMKaWdnRRq-COrOWNA90opf8ChVhgQuhl06981MGx1gik3m9xYLGOmT6jE' },
    { name: 'Zainab Malik', role: 'Sustainability Lead', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFn506e2S-Nv7IeNnsuIQ7bXlVb6BTyf_rfeYNAkl02E1KoL4ZVV6CQtL_ivJ57K1l7PJJdbG9AGQm7FLGZG_U27JlEzNS3NH7i0GomqZzz0-_DuqHxLsZhjaBPS4X0LgxpE2a_D3HAqx6V4Qc3tg1Nh7bKP4rAP3efuKlMMSZFDi2Z5CIMCb0bINANBDYpH7cwD5od55CPqETdqWqpM8wq94wchFNCN4NmL9S1saxTWVpA65v_LIIzM052Nph-qfNowNuIdddITM' },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center text-center px-4 overflow-hidden bg-deep-indigo">
        <div 
          className="absolute inset-0 opacity-40 bg-cover bg-center" 
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDpHGWgcqdR0VBz0MzHq0jrbb-yf5kbk6Bdx8VFG78r_sVtV5QMUMX78m4PpNH3srn_Bt_ewVsZbN2gXwlcC-V1Dx32hcDJ1JYdQ92jaHfDLyKOruDAPjgvZRZkeqNe3DHzYghyTZ89mrS0Izzp2pou_Gz5xKieiT3q8d1SWTF3FXRM5JPKmHXKlz4HTFvkjuJMM4_SfXQA40DQT2Ik1QS6xtnkgxczbwxTU2xbynRnVP1j7DuAUcLb9xX3bW-Qd_R79Y8Zc3S3sFg")' }}
        ></div>
        <div className="relative z-10 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6">Powering Pakistan's <br/><span className="text-accent">Green Future</span></h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">INDIGOST is revolutionizing the national grid with advanced EV infrastructure and Solar solutions.</p>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
        {[
          { icon: 'bolt', title: 'Our Mission', desc: 'To eliminate energy insecurity in Pakistan by providing affordable, accessible, and renewable power solutions.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0RfcrBXcdC_3EnHSCqWxCScEvFPqSM4zGT2eu8Ks6QNxqFxbQ4uvHpk0NHbWIBxJzYS95pQFUBJVCJM1ypdlQonsX7TcWNyIqGXOjCZKn_THgNoqt2YBoButMxp3FRplTKwWWpIY3O9UJNFUmMzMjWy2DhP1F4w_5vyEg1bS5wsxr06X9qkjhamEIZ6cR-NkqQBqf4XEOeVxYDcPnwYLWO43cxSIrIvy0zudVrquHyeCmY7k9HTR9qiN9jnj-gqjKdx6qDLH60mI' },
          { icon: 'public', title: 'Our Vision', desc: 'A clean, green Pakistan where energy independence drives economic growth and preserves natural beauty.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOon2Sfz0jyG0Crp0NZeNtAYpZ-dMAPRJEK8LcAMSUJxTGMCIsu2J2aJmJBBKnWbPeOCRZdOJ0qPaZhVbHS7tgZmKX351A_3Xw6eNDW2La9cMKH5q1nM3PEQ8XXpxm1uXwszmeafK_tF5JNiwInJ9qYxdaJZwZjPOofPytnJSon3PjY2vM2lRzPOxcTQ_fc98Fiwypg5JN0ZjRKDDalteh5V5ir0WPGUsZxbs_Z5OZy8iS25QQ8torkcAnYYye4SpY9v1zFtGAqRs' }
        ].map((box, i) => (
          <div key={i} className="group relative h-[450px] rounded-3xl overflow-hidden shadow-2xl transition-all hover:scale-[1.02]">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" style={{ backgroundImage: `linear-gradient(rgba(30, 27, 75, 0.7), rgba(30, 27, 75, 0.9)), url("${box.img}")` }}></div>
            <div className="relative h-full flex flex-col justify-end p-10">
              <span className="material-symbols-outlined text-accent text-5xl mb-4">{box.icon}</span>
              <h3 className="text-3xl font-bold text-white mb-2">{box.title}</h3>
              <p className="text-indigo-100 text-lg leading-relaxed">{box.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Timeline */}
      <section className="py-20 bg-indigo-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-display font-bold text-center text-deep-indigo mb-16">Our Journey</h2>
          <div className="relative border-l-2 border-indigo-200 ml-4 md:ml-[50%]">
            {timeline.map((item, i) => (
              <div key={i} className={`mb-12 relative flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-start`}>
                <div className="absolute -left-[9px] top-0 size-4 bg-accent rounded-full border-4 border-white shadow-lg md:left-[calc(50%-8px)]"></div>
                <div className={`pl-8 md:pl-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                  <span className="text-accent font-bold text-xl">{item.year}</span>
                  <h3 className="text-2xl font-bold text-deep-indigo my-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-display font-bold text-deep-indigo mb-16">Our Leadership</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {team.map((person, i) => (
            <div key={i} className="group">
              <div className="size-32 md:size-48 mx-auto rounded-full overflow-hidden border-4 border-white shadow-xl transition-all group-hover:border-accent">
                <img src={person.img} alt={person.name} className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xl font-bold text-deep-indigo mt-6">{person.name}</h4>
              <p className="text-accent font-medium text-sm">{person.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
