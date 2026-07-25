document.addEventListener('DOMContentLoaded', () => {
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Nav scroll state
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Typewriter effect
  const roles = [
    'Network Engineer',
    'CCNA / CCNP Certified',
    'Routing & Switching Specialist',
    'Firewall & Security Expert'
  ];
  const target = document.getElementById('typewriter-text');
  let roleIndex = 0, charIndex = 0, deleting = false;

  function typeLoop() {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      target.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1400);
        return;
      }
    } else {
      charIndex--;
      target.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 40 : 80);
  }
  typeLoop();

  // Skills data
  const skills = [
    {
      name: 'CCNA',
      percent: 99,
      desc: 'Cisco Certified Network Associate — validates the ability to install, configure, operate, and troubleshoot medium-size routed and switched networks. Covers IP addressing, VLANs, STP, OSPF, ACLs, and network security fundamentals.'
    },
    {
      name: 'CCNP',
      percent: 99,
      desc: 'Cisco Certified Network Professional — an advanced certification covering enterprise routing and switching, SD-WAN, network assurance, security, and automation. Builds on CCNA to handle complex, large-scale network environments.'
    },
    {
      name: 'MCSA',
      percent: 99,
      desc: 'Microsoft Certified Solutions Associate — validates skills in installing, configuring, and administering Windows Server infrastructure, including Active Directory, DNS, DHCP, Group Policy, and virtualization with Hyper-V.'
    },
    {
      name: 'Windows Administration',
      percent: 99,
      desc: 'Managing and maintaining Windows Server environments — covering user and group management, Active Directory, file and print services, server roles, patch management, and performance monitoring across enterprise environments.'
    },
    {
      name: 'FortiGate',
      percent: 99,
      desc: 'Fortinet\'s industry-leading next-generation firewall platform. Expertise in configuring firewall policies, IPS/IDS, SSL inspection, web filtering, application control, high availability (HA) clustering, and SD-WAN integration.'
    },
    {
      name: 'BGP',
      percent: 99,
      desc: 'Border Gateway Protocol — the routing protocol that powers the internet. Skilled in configuring iBGP and eBGP sessions, route policies, path selection attributes (AS-path, MED, local preference), route filtering, and BGP communities for ISP and enterprise WAN environments.'
    },
    {
      name: 'MPLS',
      percent: 99,
      desc: 'Multiprotocol Label Switching — a high-performance WAN technology that directs data using short path labels rather than long network addresses. Used for building scalable L3VPNs, traffic engineering, and carrier-grade backbone networks.'
    },
    {
      name: 'OSPF Routing',
      percent: 99,
      desc: 'Open Shortest Path First — a link-state interior gateway protocol. Proficient in multi-area OSPF design, LSA types, route summarization, authentication, stub/NSSA areas, and tuning convergence for large enterprise networks.'
    },
    {
      name: 'Firewall Configuration',
      percent: 99,
      desc: 'Designing and implementing firewall rule sets to enforce network security policies. Includes stateful packet inspection, zone-based firewalling, NAT/PAT, DMZ design, inter-VLAN security, and policy auditing across platforms including FortiGate and Cisco ASA.'
    },
    {
      name: 'Routing',
      percent: 99,
      desc: 'Configuring and optimizing IP routing across enterprise and service provider networks. Covers static and dynamic routing protocols (OSPF, EIGRP, BGP, RIP), route redistribution, policy-based routing, and route summarization for scalable network design.'
    },
    {
      name: 'Switching',
      percent: 99,
      desc: 'Building and managing Layer 2 switched networks — including VLAN configuration, 802.1Q trunking, EtherChannel/LACP, Spanning Tree Protocol (STP/RSTP/MST), port security, and multilayer switching with SVIs for inter-VLAN routing.'
    },
    {
      name: 'Troubleshooting',
      percent: 99,
      desc: 'Systematic diagnosis and resolution of network issues across all OSI layers — from physical connectivity and interface errors to routing misconfigurations, spanning tree loops, and firewall policy conflicts. Proficient with tools such as ping, traceroute, Wireshark, and CLI diagnostics.'
    },
    {
      name: 'VPN',
      percent: 99,
      desc: 'Configuring secure Virtual Private Network tunnels for site-to-site and remote-access connectivity. Experienced with IPsec IKEv1/IKEv2, SSL VPN, GRE over IPsec, DMVPN, and FortiClient VPN — ensuring encrypted, authenticated communication over untrusted networks.'
    }
  ];

  const skillsGrid = document.getElementById('skillsGrid');
  skills.forEach(skill => {
    const card = document.createElement('div');
    card.className = 'skill-card reveal';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Learn more about ${skill.name}`);
    card.innerHTML = `
      <div class="skill-top">
        <span class="skill-name">${skill.name}</span>
        <span class="skill-percent">${skill.percent}%</span>
      </div>
      <div class="skill-bar-track">
        <div class="skill-bar-fill" data-percent="${skill.percent}"></div>
      </div>
      <span class="skill-hint">Click to learn more</span>
    `;
    card.addEventListener('click', () => openModal(skill));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openModal(skill); });
    skillsGrid.appendChild(card);
  });

  // Modal logic
  const modal = document.getElementById('skillModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');

  function openModal(skill) {
    modalTitle.textContent = skill.name;
    modalDesc.textContent = skill.desc;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Reveal-on-scroll + skill bar fill + stat counters
  document.querySelectorAll('.about-card, .about-stats, .contact-grid, .cta-banner, .section-header')
    .forEach(el => el.classList.add('reveal'));

  const statObserved = new Set();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Fill skill bars when their card becomes visible
        if (entry.target.classList.contains('skill-card')) {
          const fill = entry.target.querySelector('.skill-bar-fill');
          if (fill) {
            requestAnimationFrame(() => {
              fill.style.width = fill.dataset.percent + '%';
            });
          }
        }

        // Animate stat counters
        if (entry.target.classList.contains('about-stats') && !statObserved.has(entry.target)) {
          statObserved.add(entry.target);
          animateCounters();
        }

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const interval = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        el.textContent = current;
      }, 30);
    });
  }

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetEl = document.querySelector(this.getAttribute('href'));
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
