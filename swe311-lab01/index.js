// SPDX-License-Identifier: Apache-2.0

const express = require('express');
const _ = require('lodash');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'SWE311 Lab 01',
    topic: _.startCase('license compliance audit'),
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});