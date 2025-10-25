const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::service.service', ({ strapi }) => ({
  async find(ctx) {
    // Default find
    const { data, meta } = await super.find(ctx);
    return { data, meta };
  },

  async findOne(ctx) {
    const { id } = ctx.params;
    const entity = await strapi.db.query('api::service.service').findOne({
      where: { id: Number(id) },
      populate: ['image'],
    });
    if (!entity) return ctx.notFound('Service not found');
    return entity;
  },
}));
