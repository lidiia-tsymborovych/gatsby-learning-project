import * as React from 'react';
import Layout from '../components/Layout';

import * as styles from '../styles/home.module.css';
import { Link } from 'gatsby';
import { StaticImage } from 'gatsby-plugin-image';

export default function Home() {
  return (
    <Layout>
      <section className={styles.header}>
        <div>
          <h2>Design</h2>

          <h3>Develop & Deploy</h3>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        </div>

        <StaticImage
          className={styles.banner}
          src='../images/banner.png'
          alt='site banner'
          objectFit='contain'
          width={600}
          height={610}
        />

        <Link className={styles.btn} to='/projects'>
          My projects
        </Link>
      </section>
    </Layout>
  );
}
