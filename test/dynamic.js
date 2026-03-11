'use strict';
const { Model } = require('sequelize');

const  data = [
    {
        component: 'digital-number',
        data: {
        id: '1',
        number: 1345,
        digitalwidth: 12,
        limitedigit: 4,
        digitalcolor: '#FF0000',
        },
    },
    {
        component: 'ui-viewer',
        data: [
        'assets/mock-images/test-1.png',
        'assets/mock-images/test-2.png',
        'assets/mock-images/test-3.png',
        'assets/mock-images/test-4.png',
        ],
    },
    {
        component: 'ui-card-list',
        data: [
        {
            title: 'Card title1',
            description: 'Card1 description',
            image: 'assets/mock-images/test-1.png',
        },
        {
            title: 'Card title2',
            description: 'Card2 description',
            image: 'assets/mock-images/test-2.png',
        },
        {
            title: 'Card title3',
            description: 'Card3 description',
            image: 'assets/mock-images/test-3.png',
        },
        {
            title: 'Card title1',
            description: 'Card1 description',
            image: 'assets/mock-images/test-1.png',
        },
        {
            title: 'Card title2',
            description: 'Card2 description',
            image: 'assets/mock-images/test-2.png',
        },
        {
            title: 'Card title3',
            description: 'Card3 description',
            image: 'assets/mock-images/test-3.png',
        },
        ],
    }
];

const formConfigData_01 = {
  fields: [
    { label: "username", type: "text", required: false },
    { label: "password", type: "password", required: false },
    { label: "email", type: "email", required: false }
  ],
};
const formConfigData_02 = {
  fields: [
    { label: "username", type: "text", required: false },
    { label: "password", type: "password", required: false },
    { label: "email", type: "email", required: false },
    { label: "accesscode", type: "text", required: false }
  ],
};

//

module.exports = (sequelize, DataTypes) => {
  class Dynamic extends Model {
    
    static associate(models) {
    }
  }
  Dynamic.init({
    // title: DataTypes.STRING,
    // content: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'Dynamic',
  });
  return Dynamic;
};

module.exports.getDynamicData = () => {
  return data;
}

module.exports.getFormConfigData_01 = () => {
  return formConfigData_01;
}

module.exports.getFormConfigData_02 = () => {
  return formConfigData_02;
}

