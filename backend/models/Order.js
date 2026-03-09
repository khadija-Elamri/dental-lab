import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  patientName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  workType: {
    type: DataTypes.ENUM('Couronne', 'Prothèse', 'Appareil', 'Bridge', 'Facette'),
    allowNull: false
  },
  shadeColor: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.ENUM('En cours', 'Prêt', 'Livré'),
    defaultValue: 'En cours'
  },
  deliveryDate: {
    type: DataTypes.DATE
  },
  price: {
    type: DataTypes.DECIMAL(10, 2)
  },
  notes: {
    type: DataTypes.TEXT
  },
  caseImages: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  source: {
    type: DataTypes.ENUM('lab', 'doctor'),
    defaultValue: 'lab'
  }
});

export default Order;
