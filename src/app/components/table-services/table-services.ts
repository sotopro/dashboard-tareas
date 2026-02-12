import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-table-services',
  imports: [],
  templateUrl: './table-services.html',
  styleUrl: './table-services.css',
})
export class TableServices {
  services = signal([
    {
      id: 1,
      name: 'SQL Server',
      port: 1435,
      type: 'Database',
      isActive: true,
    },
    {
      id: 2,
      name: 'MySQL',
      port: 3306,
      type: 'Database',
      isActive: true,
    },
    {
      id: 3,
      name: 'PostgreSQL',
      port: 5432,
      type: 'Database',
      isActive: false,
    },
    {
      id: 4,
      name: 'Redis',
      port: 6379,
      type: 'Cache',
      isActive: true,
    },
    {
      id: 5,
      name: 'MongoDB',
      port: 27017,
      type: 'Database',
      isActive: false,
    },
    {
      id: 6,
      name: 'RabbitMQ',
      port: 5672,
      type: 'Message Broker',
      isActive: true,
    },
    {
      id: 7,
      name: 'Kafka',
      port: 9092,
      type: 'Message Broker',
      isActive: true,
    },
    {
      id: 8,
      name: 'Elasticsearch',
      port: 9200,
      type: 'Search Engine',
      isActive: true,
    },
    {
      id: 9,
      name: 'Nginx',
      port: 80,
      type: 'Web Server',
      isActive: true,
    },
    {
      id: 10,
      name: 'Tomcat',
      port: 8080,
      type: 'Web Server',
      isActive: true,
    },
  ]);

  totalActiveServices = computed(
    () => this.services().filter((service) => service.isActive).length,
  );
}
