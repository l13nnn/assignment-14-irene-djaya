"use client";

import React from 'react';
import { Form, Input, Select, Button, message } from 'antd';

const { Option } = Select;
const { TextArea } = Input;

export default function ExtracurricularRegistrationForm() {
  const [form] = Form.useForm();

  const handleSubmit = (values) => {
    console.log('Data sent:', values);
    message.success('Registration successful!');
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleSubmit} style={{ maxWidth: 500, margin: '0 auto', padding: 24, background: '#f9f9f9', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <Form.Item
        label="Student Name"
        name="studentName"
        rules={[{ required: true, message: 'Name must be filled in!' }]}
      >
        <Input placeholder="Enter the student name" />
      </Form.Item>

      <Form.Item
        label="Grade"
        name="grade"
        rules={[{ required: true, message: 'Select a grade' }]}
      >
        <Select placeholder="Select a grade">
          <Option value="X">X</Option>
          <Option value="XI">XI</Option>
          <Option value="XII">XII</Option>
        </Select>
      </Form.Item>

      <Form.Item
        label="Extracurricular"
        name="extracurricular"
        rules={[{ required: true, message: 'Choose an extracurricular' }]}
      >
        <Select placeholder="Choose an extracurricular">
          <Option value="Basketball">Basketball</Option>
          <Option value="Futsal">Futsal</Option>
          <Option value="Music">Music</Option>
          <Option value="Flag Raising Team">Flag Raising Team</Option>
        </Select>
      </Form.Item>

      <Form.Item
        label="Reason for joining"
        name="reason"
        rules={[
          { required: true, message: 'Reason must be filled in' },
          { min: 10, message: 'Minimum 10 characters' },
        ]}
      >
        <TextArea rows={4} placeholder="Write the reason why you want to join" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          Regist
        </Button>
      </Form.Item>
    </Form>
  );
};