// Pictures and videos for the items, news-site style.
// Pictures: free images from Wikimedia Commons (public domain / CC BY / CC BY-SA only) - the credit line must stay.
// Videos: only YouTube videos that were checked to exist (title and channel from YouTube itself).
import type { Item, Topic, TopicId } from './items';

// url: a picture on the internet; local: a picture inside the app (require). page: where the credit line leads.
export type Picture = { url?: string; local?: number; credit: string; page?: string };
export type YouTube = { id: string; title: string; channel: string };

// The owner's own AI pictures (made in Google Flow, prompts in content/picture-prompts.md), inside the app.
// They come before the Commons pictures. A new picture: put it in assets/pictures, run scripts/shrink-pictures.ps1,
// add a line here.
const flow = (local: number): Picture => ({ local, credit: 'Picture: AI (Google Flow)' });
const ownPictures: Record<string, Picture> = {
  'five-percent': flow(require('../../assets/pictures/five-percent.jpg')),
  'empty-matter': flow(require('../../assets/pictures/empty-matter.jpg')),
  'planck-consciousness': flow(require('../../assets/pictures/planck-consciousness.jpg')),
  'eddington-mind-stuff': flow(require('../../assets/pictures/eddington-mind-stuff.jpg')),
  'near-death-lancet': flow(require('../../assets/pictures/near-death-lancet.jpg')),
  'placebo-surgery': flow(require('../../assets/pictures/placebo-surgery.jpg')),
  'tummo-monks': flow(require('../../assets/pictures/tummo-monks.jpg')),
  'wim-hof-immune': flow(require('../../assets/pictures/wim-hof-immune.jpg')),
  'ramban-no-nature': flow(require('../../assets/pictures/ramban-no-nature.jpg')),
  'vinegar-burns': flow(require('../../assets/pictures/vinegar-burns.jpg')),
  'double-slit': flow(require('../../assets/pictures/double-slit.jpg')),
  'entanglement-nobel': flow(require('../../assets/pictures/entanglement-nobel.jpg')),
  'olam-helem': flow(require('../../assets/pictures/olam-helem.jpg')),
  'ein-od-milvado': flow(require('../../assets/pictures/ein-od-milvado.jpg')),
};

// One Commons picture: its picture URL, its file name on Commons, the author and the license.
const c = (url: string, file: string, by: string, license: string): Picture => ({
  url,
  credit: `Picture: ${by} \u00b7 ${license} \u00b7 Wikimedia Commons`,
  page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
});

const itemPictures: Record<string, Picture> = {
  'five-percent': c(
    // the Bullet Cluster: the blue is dark matter, seen only by its pull
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/1e0657_scale.jpg/960px-1e0657_scale.jpg',
    '1e0657_scale.jpg',
    'NASA/CXC/M. Weiss',
    'Public domain',
  ),
  'empty-matter': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Electromagnetic_spectrum_-eng.svg/960px-Electromagnetic_spectrum_-eng.svg.png',
    'Electromagnetic_spectrum_-eng.svg',
    'Horst Frank',
    'CC BY-SA 4.0',
  ),
  'planck-consciousness': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Max_Planck_1933.jpg/960px-Max_Planck_1933.jpg',
    'Max_Planck_1933.jpg',
    'Unknown author',
    'Public domain',
  ),
  'eddington-mind-stuff': c(
    'https://upload.wikimedia.org/wikipedia/commons/3/37/1919_eclipse_positive.jpg',
    '1919_eclipse_positive.jpg',
    'F. W. Dyson, A. S. Eddington, C. Davidson',
    'Public domain',
  ),
  'near-death-lancet': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Hieronymus_Bosch_013_%28cropped%29.jpg/960px-Hieronymus_Bosch_013_%28cropped%29.jpg',
    'Hieronymus_Bosch_013_(cropped).jpg',
    'Hieronymus Bosch',
    'Public domain',
  ),
  'placebo-surgery': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Operating_room.jpg/960px-Operating_room.jpg',
    'Operating_room.jpg',
    'John Crawford',
    'Public domain',
  ),
  'tummo-monks': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Kee_monastery_Spiti_Valley_%28edited%29.jpg/960px-Kee_monastery_Spiti_Valley_%28edited%29.jpg',
    'Kee_monastery_Spiti_Valley_(edited).jpg',
    'Kulbhushan Singh Suryawanshi / Aristeas',
    'CC BY-SA 4.0',
  ),
  'wim-hof-immune': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/57th_RQS_PJs_perform_cold_exposure_training_with_Wim_Hof_Instructor_%287352076%29.jpg/960px-57th_RQS_PJs_perform_cold_exposure_training_with_Wim_Hof_Instructor_%287352076%29.jpg',
    '57th_RQS_PJs_perform_cold_exposure_training_with_Wim_Hof_Instructor_(7352076).jpg',
    'U.S. Air Force, Senior Airman Brooke Keisler',
    'Public domain',
  ),
  'ramban-no-nature': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Poussin_-_The_Crossing_of_the_Red_Sea%2C_1632-1634%2C_1843-4.jpg/960px-Poussin_-_The_Crossing_of_the_Red_Sea%2C_1632-1634%2C_1843-4.jpg',
    'Poussin_-_The_Crossing_of_the_Red_Sea,_1632-1634,_1843-4.jpg',
    'Nicolas Poussin',
    'Public domain',
  ),
  'vinegar-burns': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Ancient_oil_lamps%2C_Akhisar_Museum.jpg/960px-Ancient_oil_lamps%2C_Akhisar_Museum.jpg',
    'Ancient_oil_lamps,_Akhisar_Museum.jpg',
    'Pragdon',
    'CC0',
  ),
  'double-slit': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Double-slit_experiment_results_Tonomura_2.jpg/960px-Double-slit_experiment_results_Tonomura_2.jpg',
    'Double-slit_experiment_results_Tonomura_2.jpg',
    'Belsazar (results: A. Tonomura)',
    'CC BY-SA 3.0',
  ),
  'entanglement-nobel': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Alain_Aspect_experiment_1981_diagram.svg/960px-Alain_Aspect_experiment_1981_diagram.svg.png',
    'Alain_Aspect_experiment_1981_diagram.svg',
    'Neolexx',
    'CC BY 3.0',
  ),
  'olam-helem': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Tree_of_life.png/960px-Tree_of_life.png',
    'Tree_of_life.png',
    'Leonhard Beck (Portae Lucis, 1516)',
    'Public domain',
  ),
  'ein-od-milvado': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Milky_Way_Arch.jpg/960px-Milky_Way_Arch.jpg',
    'Milky_Way_Arch.jpg',
    'Bruno Gilli/ESO',
    'CC BY 4.0',
  ),
};

const topicPictures: Partial<Record<TopicId, Picture>> = {
  'small-world': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/NASA-HS201427a-HubbleUltraDeepField2014-20140603.jpg/960px-NASA-HS201427a-HubbleUltraDeepField2014-20140603.jpg',
    'NASA-HS201427a-HubbleUltraDeepField2014-20140603.jpg',
    'NASA, ESA, H. Teplitz, M. Rafelski et al.',
    'Public domain',
  ),
  'consciousness': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/960px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',
    'Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',
    'NASA, ESA, Hubble Heritage Team',
    'Public domain',
  ),
  'mind-matter': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Ant_Nebula.jpg/960px-Ant_Nebula.jpg',
    'Ant_Nebula.jpg',
    'NASA, ESA, Hubble Heritage Team',
    'Public domain',
  ),
  'beyond-nature': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/ESO_-_Milky_Way.jpg/960px-ESO_-_Milky_Way.jpg',
    'ESO_-_Milky_Way.jpg',
    'ESO/S. Brunier',
    'CC BY 4.0',
  ),
  'quantum': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/960px-Crab_Nebula.jpg',
    'Crab_Nebula.jpg',
    'NASA, ESA, J. Hester, A. Loll',
    'Public domain',
  ),
  'hidden-world': c(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Carina_Nebula_field_JWST_NIRCam.jpg/960px-Carina_Nebula_field_JWST_NIRCam.jpg',
    'Carina_Nebula_field_JWST_NIRCam.jpg',
    'NASA/ESA/CSA JWST; M. Reiter et al., M. Thevenot',
    'CC BY-SA 4.0',
  ),
};

const itemVideos: Record<string, YouTube> = {
  'five-percent': {
    id: 'QAa2O_8wBUQ',
    title: 'What is Dark Matter and Dark Energy?',
    channel: 'Kurzgesagt \u2013 In a Nutshell',
  },
  'near-death-lancet': {
    id: '-4xzm4FsGHU',
    title: 'Dr. Sam Parnia on the AWARE-II Study: Consciousness and Awareness during Cardiac Arrest',
    channel: 'Parnia Lab at NYU Langone Health',
  },
  'tummo-monks': {
    id: 'YtoFJ0zroN8',
    title: 'Can People Use Meditation To Change Their Body Temperature?',
    channel: 'VICE TV',
  },
  'wim-hof-immune': {
    id: '1pyo2OAKW4Y',
    title: 'Proving the impossible with Iceman Wim Hof: autonomic nervous system can be influenced',
    channel: 'EenVandaag',
  },
  'double-slit': {
    id: 'A9tKncAdlHQ',
    title: 'Why reality changes when you look at it | The Double Slit Experiment | with Jim Al-Khalili',
    channel: 'The Royal Institution',
  },
  'entanglement-nobel': {
    id: 'O0sLYBeaaAM',
    title: 'Announcement of the 2022 Nobel Prize in Physics',
    channel: 'Nobel Prize',
  },
  'olam-helem': {
    id: 'fhMuDoIcKKc',
    title: 'Metaphysics of Kabbalah: Tzimtzum',
    channel: 'Seekers of Unity',
  },
};

export const videoOf = (item: Item): YouTube | undefined => itemVideos[item.id];

export const youtubeUrl = (v: YouTube) => `https://www.youtube.com/watch?v=${v.id}`;
export const thumbOf = (v: YouTube) => `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;

// The owner's AI picture; else the Commons picture; else its video's thumbnail; else its topic's picture.
export function pictureOf(item: Item): Picture | undefined {
  const own = ownPictures[item.id] ?? itemPictures[item.id];
  if (own) return own;
  const v = videoOf(item);
  if (v)
    return {
      url: thumbOf(v),
      credit: `Video: ${v.channel} (YouTube)`,
      page: youtubeUrl(v),
    };
  return topicPictures[item.topic];
}

export const topicPicture = (topic: Topic): Picture | undefined => topicPictures[topic.id];
