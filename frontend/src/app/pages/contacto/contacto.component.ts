import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { NgForm } from '@angular/forms';

declare const bootstrap: any;

@Component({
  selector: 'app-contacto',
  standalone: false,
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css'
})
export class ContactoComponent implements AfterViewInit {
  
  @ViewChild('inscripcionModal') inscripcionModal!: ElementRef<HTMLElement>;
  @ViewChild('formInscripcion') formInscripcion!: NgForm;
  @ViewChild('formContacto') formContacto!: NgForm;
  @ViewChild('mitoast') mitoast!: ElementRef<HTMLElement>;
  @ViewChild('accordionFAQ') accordionFAQ!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    this.inicializarModal();
    this.inicializarAccordion();
  }

  private inicializarModal(): void {
    if (!this.inscripcionModal) return;

    const modalElement = this.inscripcionModal.nativeElement;

    // Event listener para cuando se muestre el modal
    modalElement.addEventListener('shown.bs.modal', () => {
      const modalNombre = document.getElementById('modal-nombre') as HTMLInputElement;
      modalNombre?.focus();
    });

    // Event listener para cuando se cierre el modal
    modalElement.addEventListener('hidden.bs.modal', () => {
      this.formInscripcion?.resetForm();
    });
  }

  private inicializarAccordion(): void {
    if (!this.accordionFAQ) return;

    const accordionElement = this.accordionFAQ.nativeElement;

    accordionElement.addEventListener('show.bs.collapse', (event: Event) => {
      const target = event.target as HTMLElement;
      console.log('La pregunta se está abriendo:', target.id);
    });

    accordionElement.addEventListener('hidden.bs.collapse', (event: Event) => {
      const target = event.target as HTMLElement;
      console.log('La pregunta se ha cerrado:', target.id);
    });
  }

  onSubmitInscripcion(form: NgForm): void {
     if (form.invalid) {
    return; // Detiene el submit si el navegador detecta errores
    }

    // Mostrar el toast
    if (this.mitoast) {
      const toastElement = this.mitoast.nativeElement;
      const toast = new bootstrap.Toast(toastElement);
      toast.show();
    }

    // Cerrar el modal
    if (this.inscripcionModal) {
      const modalElement = this.inscripcionModal.nativeElement;
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) {
        modal.hide();
      }
    }

    // Resetear el formulario
    this.formInscripcion?.resetForm();
  }

  onSubmitContacto(): void {
    alert('Mensaje enviado con éxito');
    this.formContacto?.resetForm();
  }
}