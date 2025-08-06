const validate = (schema, body) => {
  const { error } = schema.validate(body);
  if (error) {
    const errMessage = error.details.map(i => i.message).join(',');
    const err = new Error(errMessage);
    throw err;
  }
};

console.log('validate:', validate); // <- diletakkan SETELAH deklarasi

module.exports = validate;
