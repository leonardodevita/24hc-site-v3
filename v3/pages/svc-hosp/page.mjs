// Service page. Layout: v3/pages/_service/template.mjs. Copy for this page: ./data.mjs
import renderService from '../_service/template.mjs';
import data from './data.mjs';

export default {
  route: data.route,
  title: data.title,
  desc: data.desc,
  body: () => renderService(data),
};
